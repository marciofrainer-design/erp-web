const ptBRCommon = {
  selects: {
    loading: {
      title: "Carregando opções",
      description: "Estamos buscando as opções disponíveis para você.",
    },
    labelCompany: "Estabelecimento",
    labelDefault: "Selecione",
  },
  buttons: {
    search: "Pesquisar",
    searchPlaceholder: "Digite e clique em Pesquisar…",
    searchIn: "Pesquisar em",
    searchColumns: "Colunas para busca",
    columns: "Colunas",
    visibleColumns: "Colunas visíveis"
  },
  pagination: {
    perPage: "por página",
    display: "Exibir",
    of: "de"
  },
  export: {
    menu: "Exportar",
    csv: "Planilha (CSV)",
    pdf: "Documento PDF",
    footer: "Página {{page}} de {{totalPages}} · {{count}} registros",
  },
} as const;

export default ptBRCommon;
