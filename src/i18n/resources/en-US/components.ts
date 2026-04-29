const enUSCommon = {
  selects: {
    loading: {
      title: "Loading options",
      description: "We are fetching the available options for you.",
    },
    labelCompany: "Company",
    labelDefault: "Select",
  },
  buttons: {
    search: "Search",
    searchPlaceholder: "Type and click Search…",
    searchIn: "Search in",
    searchColumns: "Search columns",
    columns: "Columns",
    visibleColumns: "Visible columns"
  },
  pagination: {
    perPage: "per page",
    display: "Display",
    of: "of"
  },
  export: {
    menu: "Export",
    csv: "Spreadsheet (CSV)",
    pdf: "PDF document",
    documentTitle: "{{reportTitle}} · PDF",
    defaultReportTitle: "Data report",
    footer: "Page {{page}} of {{totalPages}} · {{count}} records",
  },
} as const;

export default enUSCommon;
