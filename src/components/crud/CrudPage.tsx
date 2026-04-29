import { useEffect } from 'react';
import type { CrudPageProps } from "@/components/crud/types";
import { CrudPageTemplate } from "./CrudPageTemplate";
import { CrudTable } from "./CrudTable";
import { CrudToolbar } from "./CrudToolbar";
import { motion } from "motion/react";
import { Loading } from "@/components/loading/Loading";
import { useAppTranslation } from "@/i18n/useAppTranslation";
import { useCrud } from "@/hooks";
import { TRANSITION_DURATION } from "./consts";
import type { EntityBase, CrudMode } from "@/types";

const CrudPage = <T extends EntityBase, TList extends EntityBase = T>({
  title,
  pageDescription,
  tableColumns,
  register,
  tabs,
  createNewItem,
  dependencies,
  validate,
  onModeChange,
}: CrudPageProps<T, TList>) => {
  const { t } = useAppTranslation("crud");
  const {
    mode,
    selectedIndex,
    searchValue,
    setSearchValue,
    formData,
    loading,
    loadingDetail,
    data,
    searchTerm,
    limit,
    selectedItem,
    showTable,
    isFormValid,
    currentPage,
    pageCount,
    totalRows,
    handlers,
  } = useCrud<T, TList>({ createNewItem, dependencies, validate });

  useEffect(() => {
    onModeChange?.(mode);
  }, [mode, onModeChange])

  if (loading || loadingDetail) {
    return (
      <Loading
        variant="page"
        size="lg"
        title={t("notifications.loadingData")}
        description={t("notifications.preparingData")}
      />
    );
  }

  const renderProps = {
    mode: mode as CrudMode,
    data: formData,
    onChange: handlers.registerChange,
  };

  const registerContent = !showTable
    ? (tabs?.(renderProps) ?? register?.(renderProps))
    : undefined;

  const hiddenFormData = JSON.stringify({ mode, formData, selectedIndex });

  return (
    <motion.div
      className="flex flex-col h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: TRANSITION_DURATION }}
    >
      <CrudPageTemplate
        title={mode === "table" ? title : ""}
        table={
          <CrudTable
            title={mode === "table" ? title : ""}
            columns={tableColumns}
            data={data}
            onRowClick={handlers.rowClick}
            onRowDblClick={handlers.rowDblClick}
            indexSelected={selectedIndex}
            rowsCount={data.length}
            totalRowsCount={totalRows}
            currentPage={currentPage}
            totalPageCount={pageCount}
            onPageChange={handlers.pageChange}
            onPageSizeChange={handlers.pageSizeChange}
            pageSize={limit}
            searchValue={searchValue}
            onSearchValueChange={setSearchValue}
            onSearchSubmit={handlers.search}
            appliedSearchTerm={searchTerm}
            onSearchClear={handlers.clearSearch}
          />
        }
        register={registerContent}
        showTable={showTable}
        footer={
          <CrudToolbar
            onView={handlers.view}
            onNew={handlers.new}
            onClone={handlers.clone}
            onDelete={handlers.delete}
            onPrint={handlers.print}
            onClose={handlers.close}
            onCancel={handlers.cancel}
            onSave={handlers.save}
            hasSelected={selectedItem !== null}
            showTable={showTable}
            isFormValid={isFormValid}
          />
        }
      />
      <div className="sr-only" aria-hidden="true">
        {hiddenFormData}
      </div>
    </motion.div>
  );
};

export default CrudPage;
