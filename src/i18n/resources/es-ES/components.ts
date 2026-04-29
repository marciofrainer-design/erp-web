const esESCommon = {
  selects: {
    loading: {
      title: "Cargando opciones",
      description: "Estamos buscando las opciones disponibles para usted.",
    },
    labelCompany: "Empresa",
    labelDefault: "Seleccione",
  },
  buttons: {
    search: "Buscar",
    searchPlaceholder: "Escriba y pulse Buscar…",
    searchIn: "Buscar en",
    searchColumns: "Columnas para la búsqueda",
    columns: "Columnas",
    visibleColumns: "Columnas visibles"
  },
  pagination: {
    perPage: "por página",
    display: "Mostrar",
    of: "de"
  },
  export: {
    menu: "Exportar",
    csv: "Hoja de cálculo (CSV)",
    pdf: "Documento PDF",
    footer: "Página {{page}} de {{totalPages}} · {{count}} registros",
  },
} as const;

export default esESCommon;
