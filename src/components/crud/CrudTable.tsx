import { ChevronLeft, ChevronRight } from "lucide-react";
import { DataTableBase } from "../dataTable/DataTableBase";
import type { TableProps } from "../table/types";
import { useAppTranslation } from "@/i18n/useAppTranslation";

const CrudTable = <TList extends object>({
  title,
  rowsCount,
  totalRowsCount,
  currentPage = 1,
  totalPageCount = 1,
  onPageChange,
  ...props
}: TableProps<TList>) => {
  return (
    <div className="flex-1 bg-surface-container-lowest rounded-2xl shadow-ambient flex flex-col relative">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary z-20"></div>
      <DataTableBase title={title} {...props} onPageChange={onPageChange} currentPage={currentPage} totalPageCount={totalPageCount} totalRowsCount={totalRowsCount} rowsCount={rowsCount} />      
    </div>
  );
};

export { CrudTable };
