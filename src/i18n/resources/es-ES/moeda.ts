const esESMoeda = {
  crud: {
    title: "Registro del Moneda",
    subtitle: "Gestione los pisos de su hotel de manera eficiente y organizada.",
    fields: {
      keyName: "Id",
      nameLabel: "Nombre",
      situation: "Situación",
      company: "Establecimiento",
      symbol: "Símbolo",
    },
    editLabel: "Editar Moneda",
    createLabel: "Nueva Moneda",
  },
  inputs: {
    nameLabel: "Nombre",
    situation: "Situación",
    company: "Establecimiento",
    symbol: "Símbolo",
    iso: "ISO",
    decimalQuantity: "Cantidad decimales",
    singular: "Singular",
    plural: "Plural",
    fractionSingular: "Fracción singular",
    fractionPlural: "Fracción plural",
  },
  validation: {
    nmmoeda: {
      required: "El nombre es obligatorio",
      max: "El nombre debe tener como máximo 50 caracteres",
    },
    dssimbolo: {
      required: "El símbolo es obligatorio",
      max: "El símbolo debe tener como máximo 3 caracteres",
      pattern: "Use solo letras, números, _ o -",
    },
    fliso: {
      required: "El ISO es obligatorio",
    },
    qtdecimais: {
      required: "La cantidad de decimales es obligatoria",
      max: "La cantidad de decimales debe estar entre 0 y 2",
    },
    nmsingular: {
      required: "El singular es obligatorio",
      max: "El singular debe tener como máximo 50 caracteres",
    },
    nmplural: {
      required: "El plural es obligatorio",
      max: "El plural debe tener como máximo 50 caracteres",
    },
    nmfracaosingular: {
      required: "La fracción singular es obligatoria",
      max: "La fracción singular debe tener como máximo 50 caracteres",
    },
    nmfracaoplural: {
      required: "La fracción plural es obligatoria",
      max: "La fracción plural debe tener como máximo 50 caracteres",
    },
  },
} as const;

export default esESMoeda;
