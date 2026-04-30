import { useState, useMemo } from "react";
import {
  ArrowDown,
  Check,
  ArrowUpDown,
  ArrowUp,
  Search,
  Columns2,
  FileSpreadsheet,
  FileText,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Download,
} from "lucide-react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import type {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  Row,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FieldType } from "@/types";
import type { TableProps } from "./types";
import { useAppTranslation } from "@/i18n/useAppTranslation";

// ─── Export helpers ────────────────────────────────────────────────────────────

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function exportCSV<T extends object>(
  rows: T[],
  columns: TableProps<T>["columns"]
) {
  if (!columns.length) return;
  const escapeCSVValue = (value: unknown) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;
  const sep = ";";
  const header = columns.map((c) => escapeCSVValue(c.label)).join(sep);
  const body = rows
    .map((r) => columns.map((c) => escapeCSVValue(r[c.field])).join(sep))
    .join("\n");
  // UTF-8 BOM + semicolon delimiter improves Excel compatibility in pt-BR.
  const csvContent = `\uFEFF${header}\n${body}`;
  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "tabela.csv";
  a.click();
}

function exportPDF<T extends object>(
  rows: T[],
  columns: TableProps<T>["columns"],
  options: {
    reportTitle: string;
    t: (key: string, opts?: Record<string, string | number>) => string;
  }
) {
  const { reportTitle, t } = options;
  if (!columns.length) return;

  const colW = Math.floor(760 / columns.length);
  const rowH = 22;
  const margin = 20;
  const pageW = 800;
  const pageH = 1100;
  const hdrH = 28;
  const maxRows = Math.floor((pageH - margin * 2 - hdrH) / rowH);
  const pages = Math.max(1, Math.ceil(rows.length / maxRows));
  const headingHtml = escapeHtml(reportTitle);
  let html = "";
  for (let p = 0; p < pages; p++) {
    const slice = rows.slice(p * maxRows, (p + 1) * maxRows);
    const footerHtml = escapeHtml(
      t("export.footer", {
        page: p + 1,
        totalPages: pages,
        count: rows.length,
      })
    );
    html += `<div style="page-break-after:always;width:${pageW}px;padding:${margin}px;box-sizing:border-box;font-family:sans-serif">
      <div style="font-size:18px;font-weight:700;margin-bottom:12px;color:#0f172a">${headingHtml}</div>
      <table style="width:100%;border-collapse:collapse;font-size:12px">
        <thead><tr style="background:#0f172a;color:#fff">${columns
          .map(
            (c) =>
              `<th style="padding:8px 6px;text-align:left;width:${colW}px">${escapeHtml(String(c.label))}</th>`
          )
          .join("")}</tr></thead>
        <tbody>${slice
          .map(
            (r, i) =>
              `<tr style="background:${i % 2 === 0 ? "#f9fafb" : "#fff"}">${columns
                .map(
                  (c) =>
                    `<td style="padding:6px;border-bottom:1px solid #e5e7eb">${escapeHtml(String(r[c.field] ?? ""))}</td>`
                )
                .join("")}</tr>`
          )
          .join("")}</tbody>
      </table>
      <div style="margin-top:8px;font-size:11px;color:#9ca3af">${footerHtml}</div>
    </div>`;
  }
  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(
    `<html><head><title>${reportTitle}</title><style>@media print{body{margin:0}}</style></head><body>${html}<script>window.onload=()=>{window.print()}</script></body></html>`
  );
  win.document.close();
}

// ─── Sort icon ─────────────────────────────────────────────────────────────────

const SortIcon = ({ sorted }: { sorted: false | "asc" | "desc" }) => {
  if (!sorted)
    return <ArrowUpDown className="ml-1 h-3.5 w-3.5 text-outline/40" />;
  if (sorted === "asc")
    return <ArrowUp className="ml-1 h-3.5 w-3.5 text-primary" />;
  return <ArrowDown className="ml-1 h-3.5 w-3.5 text-primary" />;
};

// ─── Page number button ────────────────────────────────────────────────────────

const PageBtn = ({
  n,
  cur,
  onClick,
}: {
  n: number;
  cur: number;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`h-7 w-7 rounded-md text-xs font-semibold transition-colors ${
      cur === n
        ? "bg-primary text-primary-foreground"
        : "text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-high/80"
    }`}
  >
    {n + 1}
  </button>
);

// ─── Main component ────────────────────────────────────────────────────────────

const DataTableBase = <T extends object>({
  title,
  columns,
  data,
  onRowClick,
  onRowDblClick,
  onCellChange,
  indexSelected,
  leadingColumn,
  lastColumn,
  getRowClassName,
  isDetailsTable = false,
  onPageChange,
  currentPage,
  totalPageCount,
  totalRowsCount,
  rowsCount,
  pageSize: pageSizeProp,
  onPageSizeChange,
  searchValue: searchValueProp,
  onSearchValueChange,
  onSearchSubmit,
  appliedSearchTerm,
  onSearchClear,
}: TableProps<T>) => {

  const { t } = useAppTranslation("components");

  const isServerPagination = Boolean(
    onPageChange && currentPage != null && totalPageCount != null,
  );
  const isServerSearch = Boolean(onSearchSubmit);

  // ── State ──────────────────────────────────────────────────────────────────
  const [clientSearchDraft, setClientSearchDraft] = useState("");
  const [clientSearchApplied, setClientSearchApplied] = useState("");
  const [searchableCols, setSearchableCols] = useState<Set<string>>(
    () => new Set(columns.map((c) => String(c.field)))
  );
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const searchFieldValue =
    searchValueProp !== undefined && onSearchValueChange
      ? searchValueProp
      : clientSearchDraft;

  const setSearchFieldValue = (v: string) => {
    if (searchValueProp !== undefined && onSearchValueChange) {
      onSearchValueChange(v);
    } else {
      setClientSearchDraft(v);
    }
  };

  const globalFilterChip =
    (isServerSearch ? (appliedSearchTerm ?? "").trim() : clientSearchApplied) ||
    "";

  const runSearch = () => {
    const selectedSearchFields = [...searchableCols];
    if (isServerSearch) {
      onSearchSubmit?.({ searchFields: selectedSearchFields });
    } else {
      setClientSearchApplied(clientSearchDraft.trim());
      setPagination((p) => ({ ...p, pageIndex: 0 }));
    }
  };

  const clearGlobalSearch = () => {
    if (isServerSearch) {
      onSearchClear?.();
    } else {
      setClientSearchDraft("");
      setClientSearchApplied("");
      setPagination((p) => ({ ...p, pageIndex: 0 }));
    }
  };

  const effectivePageSize = useMemo(() => {
    if (isServerPagination) {
      return Math.max(1, pageSizeProp ?? rowsCount ?? pagination.pageSize);
    }
    return Math.max(1, pagination.pageSize);
  }, [isServerPagination, pageSizeProp, rowsCount, pagination.pageSize]);

  const serverPaginationState = useMemo(
    () => ({
      pageIndex: Math.max(0, (currentPage ?? 1) - 1),
      pageSize: effectivePageSize,
    }),
    [currentPage, effectivePageSize],
  );

  // ── Visible app columns ────────────────────────────────────────────────────
  const visibleAppCols = useMemo(
    () => (isDetailsTable ? columns.filter((c) => c.useDetails) : columns),
    [columns, isDetailsTable]
  );

  // ── Cell renderer ──────────────────────────────────────────────────────────
  const renderCellContent = (
    row: T,
    rowIndex: number,
    fieldColumn: TableProps<T>["columns"][number]
  ) => {
    if (fieldColumn.cellRenderer) return fieldColumn.cellRenderer(row, rowIndex);

    if (fieldColumn.checkbox) {
      const cfg = fieldColumn.checkbox;
      const currentValue = row[fieldColumn.field];
      const isChecked = cfg.isChecked
        ? cfg.isChecked(currentValue, row, rowIndex)
        : currentValue === cfg.checkedValue;
      const handleChange =
        cfg.onChange ??
        ((targetRow: T, value: T[keyof T], idx: number) => {
          onCellChange?.(targetRow, idx, fieldColumn.field, value);
        });
      const ariaLabel =
        typeof cfg.ariaLabel === "function"
          ? cfg.ariaLabel(row, rowIndex)
          : cfg.ariaLabel ?? `Alternar ${String(fieldColumn.field)}`;
      const disable =
        typeof cfg.disabled === "function"
          ? cfg.disabled(row, rowIndex)
          : cfg.disabled ?? false;

      return (
        <input
          type="checkbox"
          checked={isChecked}
          disabled={disable}
          readOnly={!handleChange}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            e.stopPropagation();
            handleChange?.(
              row,
              e.target.checked ? cfg.checkedValue : cfg.uncheckedValue,
              rowIndex
            );
          }}
          className="w-4 h-4 cursor-pointer accent-primary disabled:cursor-not-allowed"
          aria-label={ariaLabel}
        />
      );
    }

    if (fieldColumn.type === FieldType.BOOLEAN) {
      return row[fieldColumn.field] ? (
        <Check className="w-6 h-6" />
      ) : (
        <ArrowDown className="w-6 h-6" />
      );
    }

    return String(row[fieldColumn.field] ?? "");
  };

  // ── TanStack ColumnDef[] ───────────────────────────────────────────────────
  const tanstackColumns = useMemo<ColumnDef<T>[]>(() => {
    const defs: ColumnDef<T>[] = [];

    if (leadingColumn) {
      defs.push({
        id: "__leading__",
        enableSorting: false,
        enableColumnFilter: false,
        header: () => leadingColumn.header,
        cell: ({ row }) => leadingColumn.cell(row.original, row.index),
        meta: { width: leadingColumn.width ?? "w-10", isLeading: true },
      });
    }

    visibleAppCols.forEach((c) => {
      defs.push({
        id: String(c.field),
        accessorFn: (row) => row[c.field],
        header: c.label,
        cell: ({ row }) => renderCellContent(row.original, row.index, c),
        meta: { width: c.width ?? "" },
        filterFn: (row, _colId, filterValue: string) => {
          if (!filterValue) return true;
          return String(row.original[c.field] ?? "")
            .toLowerCase()
            .includes(filterValue.toLowerCase());
        },
      } as ColumnDef<T>);
    });

    if (lastColumn) {
      defs.push({
        id: "__last__",
        enableSorting: false,
        enableColumnFilter: false,
        header: () => lastColumn.footer,
        cell: ({ row }) => lastColumn.cell(row.original, row.index),
        meta: { width: lastColumn.width ?? "w-10", isLast: true },
      });
    }

    return defs;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleAppCols, leadingColumn, lastColumn, onCellChange]);

  // ── Global search pre-filter (client-side; com servidor a lista já vem filtrada)
  const filteredData = useMemo(() => {
    if (isServerSearch) return data;
    const q = clientSearchApplied.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) =>
      [...searchableCols].some((key) =>
        String((row as Record<string, unknown>)[key] ?? "")
          .toLowerCase()
          .includes(q)
      )
    );
  }, [data, clientSearchApplied, searchableCols, isServerSearch]);

  // ── Table instance ─────────────────────────────────────────────────────────
  const table = useReactTable<T>({
    data: filteredData,
    columns: tanstackColumns,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      pagination: isServerPagination ? serverPaginationState : pagination,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: (updater) => {
      if (isServerPagination) {
        const prev = serverPaginationState;
        const next = typeof updater === "function" ? updater(prev) : updater;
        if (next.pageIndex !== prev.pageIndex) {
          onPageChange?.(next.pageIndex + 1);
        }
        if (next.pageSize !== prev.pageSize && onPageSizeChange) {
          onPageSizeChange(next.pageSize);
        }
      } else {
        setPagination(updater);
      }
    },
    manualPagination: isServerPagination,
    pageCount: isServerPagination ? totalPageCount : undefined,
    rowCount: isServerPagination ? (totalRowsCount ?? 0) : undefined,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: isServerPagination ? undefined : getPaginationRowModel(),
  });

  // ── Row class ──────────────────────────────────────────────────────────────
  const getRowClass = (row: Row<T>) => {
    const isSelected = indexSelected === row.index;
    if (getRowClassName) return getRowClassName(row.original, row.index);
    return `transition-colors group cursor-pointer ${
      isSelected
        ? "bg-primary/15 hover:bg-primary/20"
        : "bg-surface-container-low hover:bg-(--table-row-hover)"
    }`;
  };

  // ── Helpers ────────────────────────────────────────────────────────────────
  const activeFilters = columnFilters.filter((f) => f.value);
  const hasActiveFilters =
    activeFilters.length > 0 || Boolean(globalFilterChip);
  const labelForId = (id: string) =>
    visibleAppCols.find((c) => String(c.field) === id)?.label ?? id;

  const { pageIndex, pageSize } = isServerPagination
    ? serverPaginationState
    : pagination;
  const totalPages = table.getPageCount();
  const pageNums = () => {
    const nums: number[] = [];
    const delta = 2;
    for (
      let i = Math.max(0, pageIndex - delta);
      i <= Math.min(totalPages - 1, pageIndex + delta);
      i++
    )
      nums.push(i);
    return nums;
  };

  const allSortedRows = table.getSortedRowModel().rows.map((r) => r.original);

  const visibleExportColumns = () =>
    visibleAppCols.filter((c) => {
      const col = table.getColumn(String(c.field));
      return col?.getIsVisible() ?? true;
    });

  // ─────────────────────────────────────────────────────────────────────────
  const toolbarBtn =
    "h-8 gap-1.5 text-xs font-semibold border-outline-variant/50 bg-surface-container text-on-surface hover:bg-surface-container-high hover:text-on-surface dark:border-outline-variant/40 dark:bg-surface-container/80 dark:hover:bg-surface-container-high/90";

  const showPageSizeSelect = !isServerPagination || Boolean(onPageSizeChange);

  const rowsOnCurrentPage = data.length;
  let rangeStart: number;
  let rangeEnd: number;
  let totalForFooter: number;
  if (isServerPagination) {
    const total = totalRowsCount ?? 0;
    totalForFooter = total;
    const cp = currentPage ?? 1;
    if (total === 0) {
      rangeStart = 0;
      rangeEnd = 0;
    } else if (rowsOnCurrentPage === 0) {
      rangeStart = (cp - 1) * effectivePageSize + 1;
      rangeEnd = Math.min(cp * effectivePageSize, total);
    } else {
      rangeStart = (cp - 1) * effectivePageSize + 1;
      rangeEnd = Math.min(rangeStart + rowsOnCurrentPage - 1, total);
    }
  } else {
    totalForFooter = filteredData.length;
    rangeStart = totalForFooter === 0 ? 0 : pageIndex * pageSize + 1;
    rangeEnd = Math.min((pageIndex + 1) * pageSize, totalForFooter);
  }

  return (
    <div className="flex flex-col rounded-xl border border-outline-variant/35 dark:border-outline-variant/25 overflow-hidden shadow-sm bg-surface-container-low h-min-[25vh] max-h-[58vh]">

      {/* ── Toolbar ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-outline-variant/15 bg-surface-container-low/95">

        {/* Global search */}
        <div className="relative flex-1 min-w-50">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-on-surface-variant/55 pointer-events-none" />
          <Input
            value={searchFieldValue}
            onChange={(e) => setSearchFieldValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") runSearch();
            }}
            placeholder={t("buttons.searchPlaceholder")}
            className="pl-8 h-8 text-sm border-outline-variant/50 bg-surface-container text-on-surface placeholder:text-on-surface-variant/55 focus-visible:border-primary/55 focus-visible:ring-primary/20 dark:border-outline-variant/45 dark:bg-surface-container/90"
          />
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className={toolbarBtn}
          onClick={runSearch}
        >
          <Search className="h-3.5 w-3.5" />
          {t("buttons.search")}
        </Button>

        {/* Search columns picker */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className={toolbarBtn}>
              <Search className="h-3.5 w-3.5" />
              {t("buttons.searchIn")}
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-outline/60">
              {t("buttons.searchColumns")}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {visibleAppCols.map((c) => (
                <DropdownMenuCheckboxItem
                  key={String(c.field)}
                  checked={searchableCols.has(String(c.field))}
                  onCheckedChange={() =>
                    setSearchableCols((prev) => {
                      const n = new Set(prev);
                      if (n.has(String(c.field))) {
                        n.delete(String(c.field));
                      } else {
                        n.add(String(c.field));
                      }
                      return n;
                    })
                  }
                >
                  {c.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Column visibility */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className={toolbarBtn}>
              <Columns2 className="h-3.5 w-3.5" />
              {t("buttons.columns")}
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-outline/60">
              {t("buttons.visibleColumns")}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {table
                .getAllColumns()
                .filter(
                  (col) =>
                    col.getCanHide() &&
                    col.id !== "__leading__" &&
                    col.id !== "__last__"
                )
                .map((col) => (
                  <DropdownMenuCheckboxItem
                    key={col.id}
                    checked={col.getIsVisible()}
                    onCheckedChange={(v) => col.toggleVisibility(v)}
                  >
                    {labelForId(col.id)}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Export */}
        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className={toolbarBtn}>
                <Download className="h-3.5 w-3.5" />
                {t("export.menu")}
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-outline/60">
                  {t("export.menu")}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="gap-2 text-xs font-medium cursor-pointer"
                  onClick={() => exportCSV(allSortedRows, visibleExportColumns())}
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  {t("export.csv")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="gap-2 text-xs font-medium cursor-pointer"
                  onClick={() => {
                    const cols = visibleExportColumns();
                    const reportTitle = title?.trim() ? title : "";
                    exportPDF(allSortedRows, cols, { reportTitle, t });
                  }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t("export.pdf")}
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* ── Active filter chips ──────────────────────────────────────────────── */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2 bg-surface-container/50 border-b border-outline-variant/10">
          <span className="text-[11px] text-outline/50 mr-1">Filtros ativos:</span>
          {globalFilterChip && (
            <Badge variant="secondary" className="text-[11px] gap-1">
              {`"${globalFilterChip}"`}
              <X
                className="h-2.5 w-2.5 cursor-pointer"
                onClick={clearGlobalSearch}
              />
            </Badge>
          )}
          {activeFilters.map((f) => (
            <Badge key={f.id} variant="secondary" className="text-[11px] gap-1">
              {labelForId(f.id)}: {String(f.value)}
              <X
                className="h-2.5 w-2.5 cursor-pointer"
                onClick={() =>
                  setColumnFilters((prev) => prev.filter((x) => x.id !== f.id))
                }
              />
            </Badge>
          ))}
          <button
            type="button"
            onClick={() => {
              clearGlobalSearch();
              setColumnFilters([]);
              if (!isServerPagination) {
                setPagination((p) => ({ ...p, pageIndex: 0 }));
              }
            }}
            className="text-[11px] text-destructive flex items-center gap-1 ml-1 hover:opacity-80"
          >
            <X className="h-2.5 w-2.5" /> Limpar tudo
          </button>
        </div>
      )}

      {/* ── Table ───────────────────────────────────────────────────────────── */}
      <div className="relative overflow-auto flex-1 no-scrollbar">
        <Table
          className="w-full text-left border-separate border-spacing-0"
          id="table-base"
        >
          <TableHeader className="bg-surface-container-low/95 backdrop-blur-md">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const meta = header.column.columnDef.meta as
                    | Record<string, unknown>
                    | undefined;
                  const width = (meta?.width as string) ?? "";
                  const isLeading = meta?.isLeading as boolean | undefined;
                  const isLast = meta?.isLast as boolean | undefined;
                  const canSort = header.column.getCanSort();

                  if (isLeading || isLast) {
                    return (
                      <TableHead
                        key={header.id}
                        className={`sticky top-0 z-20 px-4 py-4 bg-surface-container-low/95 backdrop-blur-md ${width}`}
                        style={{ backgroundColor: "var(--color-table-header-bg)" }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </TableHead>
                    );
                  }

                  return (
                    <TableHead
                      key={header.id}
                      className={`sticky top-0 z-20 px-6 py-4 text-[11px] font-extrabold text-outline uppercase tracking-widest border-b border-outline-variant/10 bg-surface-container-low/95 backdrop-blur-md select-none ${canSort ? "cursor-pointer hover:text-primary" : ""} ${width}`}
                      style={{
                        color: header.column.getIsSorted()
                          ? "var(--color-primary)"
                          : "var(--color-table-text)",
                        backgroundColor: "var(--color-table-header-bg)",
                      }}
                      onClick={
                        canSort
                          ? header.column.getToggleSortingHandler()
                          : undefined
                      }
                    >
                      <span className="inline-flex items-center">
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                        {canSort && (
                          <SortIcon sorted={header.column.getIsSorted()} />
                        )}
                      </span>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className="divide-y divide-outline-variant/5">
            {table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={tanstackColumns.length}
                  className="py-12 text-center text-sm text-outline/50"
                >
                  Nenhum resultado encontrado
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => {
                const isSelected = indexSelected === row.index;
                return (
                  <TableRow
                    key={row.id}
                    className={getRowClass(row)}
                    onClick={() => onRowClick?.(row.original, row.index)}
                    onDoubleClick={() =>
                      onRowDblClick?.(row.original, row.index)
                    }
                  >
                    {row.getVisibleCells().map((cell) => {
                      const meta = cell.column.columnDef.meta as
                        | Record<string, unknown>
                        | undefined;
                      const width = (meta?.width as string) ?? "";
                      const isLeading = meta?.isLeading as boolean | undefined;
                      const isLast = meta?.isLast as boolean | undefined;

                      if (isLeading || isLast) {
                        return (
                          <TableCell
                            key={cell.id}
                            className={`px-4 py-4 ${width}`}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        );
                      }

                      return (
                        <TableCell
                          key={cell.id}
                          className={`px-6 py-4 text-sm font-medium ${
                            isSelected && !getRowClassName
                              ? "font-semibold"
                              : "text-outline"
                          } ${width}`}
                          style={{
                            color:
                              isSelected && !getRowClassName
                                ? "var(--color-primary)"
                                : "var(--color-table-text)",
                          }}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* ── Footer / Pagination ──────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-outline-variant/10 bg-surface-container-low/95">

        {/* Page size + info */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant/80">
          <span>{t("pagination.display")}</span>
          {showPageSizeSelect ? (
            <Select
              value={String(effectivePageSize)}
              onValueChange={(v) => {
                const n = Number(v);
                if (isServerPagination && onPageSizeChange) {
                  onPageSizeChange(n);
                } else if (!isServerPagination) {
                  setPagination({ pageIndex: 0, pageSize: n });
                }
              }}
            >
              <SelectTrigger className="h-7 w-16 text-xs border-outline-variant/40 bg-surface-container text-on-surface dark:bg-surface-container/80 dark:border-outline-variant/35">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 50, 100].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <span className="font-semibold tabular-nums text-on-surface">
              {effectivePageSize}
            </span>
          )}
          <span>{t("pagination.perPage")}</span>
          <span className="ml-2 text-on-surface-variant/60">
            <b className="text-on-surface tabular-nums">
              {rangeStart}–{rangeEnd}
            </b>{" "}
            {t("pagination.of")}{" "}
            <b className="text-on-surface tabular-nums">{totalForFooter}</b>
          </span>
        </div>

        {/* Page navigation */}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-on-surface hover:bg-surface-container-high dark:hover:bg-surface-container-high/80"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {pageIndex > 2 && (
            <>
              <PageBtn n={0} cur={pageIndex} onClick={() => table.setPageIndex(0)} />
              <span className="text-xs text-outline/40 px-0.5">…</span>
            </>
          )}

          {pageNums().map((n) => (
            <PageBtn
              key={n}
              n={n}
              cur={pageIndex}
              onClick={() => table.setPageIndex(n)}
            />
          ))}

          {pageIndex < totalPages - 3 && (
            <>
              <span className="text-xs text-outline/40 px-0.5">…</span>
              <PageBtn
                n={totalPages - 1}
                cur={pageIndex}
                onClick={() => table.setPageIndex(totalPages - 1)}
              />
            </>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-on-surface hover:bg-surface-container-high dark:hover:bg-surface-container-high/80"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export { DataTableBase };
