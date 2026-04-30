import { useMemo, useState, useCallback, useEffect } from "react";
import type { UseCrudOptions } from "@/components/crud/types";
import { useConfirm, useNotify } from "@/hooks";
import { getErrorMessage, normalizeSearchText } from "@/utils";
import { useAppTranslation } from "@/i18n/useAppTranslation";
import {
  CRUD_DEFAULT_LIMIT,
  CRUD_DEFAULT_PAGE,
} from "@/components/crud/consts";
import type { CrudMode } from "@/types";

export function useCrud<T extends object, TList extends object = T>({
  createNewItem,
  dependencies,
  validate,
}: UseCrudOptions<T, TList>) {
  const { t } = useAppTranslation("crud");
  const notify = useNotify();
  const confirm = useConfirm();

  const [mode, setMode] = useState<CrudMode>("table");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchFields, setSearchFields] = useState<string[]>([]);
  const [formData, setFormData] = useState<T>(
    () => createNewItem?.() ?? ({} as T),
  );
  const { repository } = dependencies || {};
  const primaryKeyName = repository?.getPrimaryKeyName();
  const [data, setData] = useState<TList[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [currentPage, setCurrentPage] = useState(CRUD_DEFAULT_PAGE);
  const [pageCount, setPageCount] = useState(CRUD_DEFAULT_PAGE);
  const [limit, setLimit] = useState(CRUD_DEFAULT_LIMIT);
  const [totalRows, setTotalRows] = useState(0);

  const selectedItem = useMemo(() => {
    return selectedIndex !== null ? data[selectedIndex] : null;
  }, [selectedIndex, data]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const q = normalizeSearchText(searchTerm.trim());
      const result = await repository.getAll({
        page: currentPage,
        limit,
        q,
        ...(searchFields.length
          ? { searchFields: searchFields.join(",") }
          : {}),
      });
      console.log(result);
      setData(result.data);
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
    notify,
    t,
    currentPage,
    limit,
    searchTerm,
    searchFields,
  ]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (
      selectedIndex !== null &&
      (selectedIndex < 0 || selectedIndex >= data.length)
    ) {
      setSelectedIndex(null);
    }
  }, [data.length, selectedIndex]);

  const handleSearch = useCallback(
    (params: { searchFields: string[] }) => {
      setSearchTerm(searchValue);
      console.log("searchFields", params.searchFields);
      setSearchFields(params.searchFields);
      setSelectedIndex(null);
      setCurrentPage(CRUD_DEFAULT_PAGE);
    },
    [searchValue],
  );

  const handleClearSearch = useCallback(() => {
    setSearchValue("");
    setSearchTerm("");
    setSearchFields([]);
    setSelectedIndex(null);
    setCurrentPage(CRUD_DEFAULT_PAGE);
  }, []);

  const handleRowClick = useCallback(
    (_: TList, index: number) => {
      setSelectedIndex(index);
      if (mode !== "table") setMode("table");
    },
    [mode],
  );

  const handleRowDblClick = useCallback(
    async (_: TList, index: number) => {
      setSelectedIndex(index);
      const item = data[index];
      if (repository && repository.getPrimaryKeyName()) {
        const id = item[
          repository.getPrimaryKeyName() as keyof TList
        ] as number;
        try {
          setLoadingDetail(true);
          const fullItem = await repository.getById(id);
          setFormData(fullItem ?? ({ ...item } as unknown as T));
        } catch {
          setFormData({ ...item } as unknown as T);
        } finally {
          setLoadingDetail(false);
        }
      } else {
        setFormData({ ...item } as unknown as T);
      }
      setMode("view");
    },
    [data, repository],
  );

  const handleView = useCallback(async () => {
    if (!selectedItem) return;
    if (repository && primaryKeyName) {
      const id = selectedItem[primaryKeyName as keyof TList] as number;
      try {
        setLoadingDetail(true);
        const fullItem = await repository.getById(id);
        setFormData(fullItem ?? ({ ...selectedItem } as unknown as T));
      } catch {
        setFormData({ ...selectedItem } as unknown as T);
      } finally {
        setLoadingDetail(false);
      }
    } else {
      setFormData({ ...selectedItem } as unknown as T);
    }
    setMode("view");
  }, [selectedItem, repository, primaryKeyName]);

  const handleNew = useCallback(() => {
    setSelectedIndex(null);
    setFormData(createNewItem?.() ?? ({} as T));
    setMode("new");
  }, [createNewItem]);

  const handleClone = useCallback(async () => {
    if (!selectedItem) return;
    if (repository && primaryKeyName) {
      const id = selectedItem[primaryKeyName as keyof TList] as number;
      try {
        setLoadingDetail(true);
        const fullItem = await repository.getById(id);
        setFormData(fullItem ?? ({ ...selectedItem } as unknown as T));
      } catch {
        setFormData({ ...selectedItem } as unknown as T);
      } finally {
        setLoadingDetail(false);
      }
    } else {
      setFormData({ ...selectedItem } as unknown as T);
    }
    setMode("clone");
  }, [selectedItem, repository, primaryKeyName]);

  const handleDelete = useCallback(async () => {
    if (!selectedItem) return;
    if (!repository || !primaryKeyName) {
      notify.error(t("notifications.invalidRepositoryConfig"));
      return;
    }
    const valueToDelete = selectedItem[primaryKeyName as keyof TList];
    if (!valueToDelete) {
      notify.error(t("notifications.invalidPrimaryKey"), {
        description: t("notifications.missingPrimaryKeyValue"),
      });
      return;
    }
    const shouldDelete = await confirm({
      title: t("confirmations.deleteTitle"),
      description: t("confirmations.deleteDescription"),
      confirmText: t("confirmations.deleteConfirmText"),
      cancelText: t("confirmations.deleteCancelText"),
      variant: "destructive",
    });
    if (!shouldDelete) {
      notify.info(t("notifications.deleteCancelled"));
      return;
    }
    try {
      await repository.delete(valueToDelete as number);
      notify.success(t("notifications.deleteSuccess"));
      await fetchData();
      setSelectedIndex(null);
    } catch {
      notify.error(t("notifications.deleteError"));
    }
  }, [
    selectedItem,
    repository,
    primaryKeyName,
    notify,
    fetchData,
    confirm,
    t,
  ]);

  const handlePrint = useCallback(() => {
    notify.info(t("notifications.printReport"));
  }, [notify, t]);

  const handleClose = useCallback(() => {
    setMode("table");
  }, []);

  const handleCancel = useCallback(async () => {
    const shouldCancel = await confirm({
      title: t("confirmations.cancelTitle"),
      description: t("confirmations.cancelDescription"),
      confirmText: t("confirmations.cancelConfirmText"),
      cancelText: t("confirmations.cancelCancelText"),
      variant: "destructive",
    });
    if (shouldCancel) setMode("table");
  }, [confirm, t]);

  const handleSave = useCallback(async () => {
    if (!repository) {
      notify.error(t("notifications.invalidRepositoryConfig"));
      return;
    }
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
      const isCreating = mode === "new" || mode === "clone";
      if (mode === "view")
        await repository.update(
          formData,
          formData[repository.getPrimaryKeyName() as keyof T] as number,
        );
      if (isCreating) await repository.save(formData);
      await fetchData();
      notify.success(t("notifications.savingSuccess"));
      setMode("table");
    } catch {
      notify.error(t("notifications.savingError"));
    }
  }, [formData, repository, fetchData, mode, validate, notify, confirm, t]);

  const handleRegisterChange = useCallback(
    <K extends keyof T>(field: K, value: T[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      setSelectedIndex(null);
      setCurrentPage((previousPage) => {
        const maxPage = Math.max(CRUD_DEFAULT_PAGE, pageCount);
        const clampedPage = Math.min(
          Math.max(nextPage, CRUD_DEFAULT_PAGE),
          maxPage,
        );

        if (clampedPage === previousPage) {
          return previousPage;
        }

        return clampedPage;
      });
    },
    [pageCount],
  );

  const handlePageSizeChange = useCallback((nextLimit: number) => {
    console.log("limit:", nextLimit);
    setSelectedIndex(null);
    setLimit(nextLimit);
    setCurrentPage(CRUD_DEFAULT_PAGE);
  }, []);

  const showTable = mode === "table";
  const isFormValid = validate ? validate(formData) : true;

  return {
    loadingDetail,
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
      view: handleView,
      new: handleNew,
      clone: handleClone,
      delete: handleDelete,
      print: handlePrint,
      close: handleClose,
      cancel: handleCancel,
      save: handleSave,
      registerChange: handleRegisterChange,
      pageChange: handlePageChange,
      pageSizeChange: handlePageSizeChange,
    },
  };
}

