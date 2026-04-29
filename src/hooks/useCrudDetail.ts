import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppTranslation } from "@/i18n/useAppTranslation";
import { useConfirm, useNotify } from "@/hooks";
import { getErrorMessage, normalizeSearchText } from "@/utils";
import { CRUD_DEFAULT_LIMIT, CRUD_DEFAULT_PAGE } from "@/components/crud/consts";
import type { CrudDetailMode, UseCrudDetailOptions } from "@/components/crud/tabs/types";

export function useCrudDetail<T extends object, TList extends object = T>({
  repository,
  parentIdField,
  parentId,
  createBlankItem,
  validate,
}: UseCrudDetailOptions<T, TList>) {
  const { t } = useAppTranslation("crud");
  const notify = useNotify();
  const confirm = useConfirm();

  const [mode, setMode] = useState<CrudDetailMode>("table");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchFields, setSearchFields] = useState<string[]>([]);
  const [formData, setFormData] = useState<T>(() => createBlankItem(parentId));
  const [data, setData] = useState<TList[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(CRUD_DEFAULT_PAGE);
  const [pageCount, setPageCount] = useState(CRUD_DEFAULT_PAGE);
  const [limit, setLimit] = useState(CRUD_DEFAULT_LIMIT);
  const [totalRows, setTotalRows] = useState(0);

  const selectedItem = useMemo(() => {
    return selectedIndex !== null ? data[selectedIndex] : null;
  }, [selectedIndex, data]);

  const fetchData = useCallback(async () => {
    if (!parentId) return;
    try {
      setLoading(true);
      const q = normalizeSearchText(searchTerm.trim());
      const result = await repository.getAll({
        page: currentPage,
        limit,
        ...(q ? { search: q } : {}),
        ...(searchFields.length ? { searchFields } : {}),
      });
      // Filtra apenas registros do pai na resposta (se o backend não faz isso, filtra aqui)
      const filtered = result.data.filter(
        (item) => String(item[parentIdField as keyof TList]) === String(parentId),
      );
      setData(filtered);
      setPageCount(result.totalPages);
      setCurrentPage(result.page);
      setTotalRows(result.count);
    } catch (err: unknown) {
      notify.error(
        `${t("notifications.loadingDataError", { defaultValue: "Erro ao carregar dados" })}: ${getErrorMessage(err)}`,
      );
    } finally {
      setLoading(false);
    }
  }, [
    repository,
    parentId,
    parentIdField,
    notify,
    t,
    currentPage,
    pageCount,
    limit,
    searchTerm,
    searchFields,
  ]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Reset ao trocar de pai
  useEffect(() => {
    setMode("table");
    setSelectedIndex(null);
    setSearchValue("");
    setSearchTerm("");
    setSearchFields([]);
    setFormData(createBlankItem(parentId));
  }, [parentId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = useCallback((params: { searchFields: string[] }) => {
    setSearchTerm(searchValue);
    setSearchFields(params.searchFields);
    setSelectedIndex(null);
    setCurrentPage(CRUD_DEFAULT_PAGE);
  }, [searchValue]);

  const handleClearSearch = useCallback(() => {
    setSearchValue("");
    setSearchTerm("");
    setSearchFields([]);
    setSelectedIndex(null);
    setCurrentPage(CRUD_DEFAULT_PAGE);
  }, []);

  const handleRowClick = useCallback((_: TList, index: number) => {
    setSelectedIndex(index);
  }, []);

  const handleRowDblClick = useCallback(
    async (_: TList, index: number) => {
      setSelectedIndex(index);
      const item = data[index];
      const id = item[repository.getPrimaryKeyName() as keyof TList] as number;
      try {
        const fullItem = await repository.getById(id);
        setFormData(fullItem);
      } catch {
        setFormData({ ...item } as unknown as T);
      }
      setMode("edit");
    }, 
    [data, repository],
  );

  const handleNew = useCallback(() => {
    setSelectedIndex(null);
    setFormData(createBlankItem(parentId));
    setMode("new");
  }, [createBlankItem, parentId]);

  const handleEdit = useCallback(async () => {
    if (!selectedItem) return;
    const id = selectedItem[repository.getPrimaryKeyName() as keyof TList] as number;
    try {
      const fullItem = await repository.getById(id);
      setFormData(fullItem);
    } catch {
      setFormData({ ...selectedItem } as unknown as T);
    }
    setMode("edit");
  }, [selectedItem, repository]);

  const handleDelete = useCallback(async () => {
    if (!selectedItem) return;
    const pk = selectedItem[repository.getPrimaryKeyName() as keyof TList];
    if (!pk) {
      notify.error(t("notifications.invalidPrimaryKey"));
      return;
    }
    const shouldDelete = await confirm({
      title: t("confirmations.deleteTitle"),
      description: t("confirmations.deleteDescription"),
      confirmText: t("confirmations.deleteConfirmText"),
      cancelText: t("confirmations.deleteCancelText"),
      variant: "destructive",
    });
    if (!shouldDelete) return;
    try {
      await repository.delete(pk as number);
      notify.success(t("notifications.deleteSuccess"));
      await fetchData();
      setSelectedIndex(null);
    } catch {
      notify.error(t("notifications.deleteError"));
    }
  }, [selectedItem, repository, fetchData, notify, confirm, t]);

  const handleCancel = useCallback(async () => {
    const shouldCancel = await confirm({
      title: t("confirmations.cancelTitle"),
      description: t("confirmations.cancelDescription"),
      confirmText: t("confirmations.cancelConfirmText"),
      cancelText: t("confirmations.cancelCancelText"),
      variant: "destructive",
    });
    if (shouldCancel) {
      setMode("table");
      setFormData(createBlankItem(parentId));
    }
  }, [confirm, t, createBlankItem, parentId]);

  const handleSave = useCallback(async () => {
    if (validate && !validate(formData)) {
      notify.warning(t("notifications.formInvalid"));
      return;
    }
    const shouldSave = await confirm({
      title: t("confirmations.saveTitle"),
      description: t("confirmations.saveDescription"),
      confirmText: t("confirmations.saveConfirmText"),
      cancelText: t("confirmations.saveCancelText"),
      variant: "default",
    });
    if (!shouldSave) return;
    try {
      if (mode === "edit") await repository.update(formData, formData[repository.getPrimaryKeyName() as keyof T] as number);
      else await repository.save(formData);
      notify.success(t("notifications.savingSuccess"));
      await fetchData();
      setMode("table");
      setFormData(createBlankItem(parentId));
    } catch {
      notify.error(t("notifications.savingError"));
    }
  }, [formData, repository, fetchData, mode, validate, notify, confirm, t, createBlankItem, parentId]);

  const handleRegisterChange = useCallback(
    <K extends keyof T>(field: K, value: T[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      setSelectedIndex(null);
      const max = Math.max(CRUD_DEFAULT_PAGE, pageCount);
      setCurrentPage(Math.min(Math.max(nextPage, CRUD_DEFAULT_PAGE), max));
    },
    [pageCount],
  );

  const handlePageSizeChange = useCallback((nextLimit: number) => {
    setSelectedIndex(null);
    setLimit(nextLimit);
    setCurrentPage(CRUD_DEFAULT_PAGE);
  }, []);

  const isFormValid = validate ? validate(formData) : true;
  const showTable = mode === "table";

  return {
    mode,
    selectedIndex,
    searchValue,
    setSearchValue,
    formData,
    data,
    loading,
    searchTerm,
    limit,
    selectedItem,
    showTable,
    isFormValid,
    currentPage,
    pageCount,
    totalRows,
    handlers: {
      search: handleSearch,
      clearSearch: handleClearSearch,
      rowClick: handleRowClick,
      rowDblClick: handleRowDblClick,
      new: handleNew,
      edit: handleEdit,
      delete: handleDelete,
      cancel: handleCancel,
      save: handleSave,
      registerChange: handleRegisterChange,
      pageChange: handlePageChange,
      pageSizeChange: handlePageSizeChange,
    },
  };
}
