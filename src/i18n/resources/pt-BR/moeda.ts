const ptBRMoeda = {
  crud: {
    title: "Cadastro de Moeda",
    subtitle: "Gerencie as moedas do seu hotel de forma eficiente e organizada.",
    fields: {
      keyName: "Chave",
      nameLabel: "Nome",
      situation: "Sit.",
      company: "Estab.",
      symbol: "Símbolo",
    },
    editLabel: "Editar Moeda",
    createLabel: "Nova Moeda",
  },
  inputs: {
    nameLabel: "Nome",
    situation: "Situação",
    company: "Estabelecimento",
    symbol: "Símbolo",
    iso: "ISO",
    decimalQuantity: "Quantidade casas decimais",
    singular: "Singular",
    plural: "Plural",
    fractionSingular: "Fração singular",
    fractionPlural: "Fração plural",
  },
  validation: {
    nmmoeda: {
      required: "Nome é obrigatório",
      max: "Nome deve ter no maximo 50 caracteres",
    },
    dssimbolo: {
      required: "Símbolo é obrigatório",
      max: "Símbolo deve ter no maximo 3 caracteres",
      pattern: "Use apenas letras, numeros, _ ou -",
    },
    fliso: {
      required: "ISO é obrigatório",
    },
    qtdecimais: {
      required: "Quantidade de casas decimais é obrigatório",
      max: "Quantidade de casas decimais deve ser entre 0 e 2",
    },
    nmsingular: {
      required: "Singular é obrigatório",
      max: "Singular deve ter no maximo 50 caracteres",
    },
    nmplural: {
      required: "Plural é obrigatório",
      max: "Plural deve ter no maximo 50 caracteres",
    },
    nmfracaosingular: {
      required: "Fração singular é obrigatório",
      max: "Fração singular deve ter no maximo 50 caracteres",
    },
    nmfracaoplural: {
      required: "Fração plural é obrigatório",
      max: "Fração plural deve ter no maximo 50 caracteres",
    },
  },
} as const;

export default ptBRMoeda;
