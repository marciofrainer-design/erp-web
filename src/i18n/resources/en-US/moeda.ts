const enUSMoeda = {
  crud: {
    title: "Coin Registration",
    subtitle: "Manage your hotel's coins efficiently and organized.",
    fields: {
      keyName: "Id",
      nameLabel: "Name",
      situation: "Sit.",
      company: "Company",
      symbol: "Symbol",
    },
    editLabel: "Edit Coin",
    createLabel: "New Coin",
  },
  inputs: {
    nameLabel: "Name",
    situation: "Situation",
    company: "Company",
    symbol: "Symbol",
    iso: "ISO",
    decimalQuantity: "Decimal quantity",
    singular: "Singular",
    plural: "Plural",
    fractionSingular: "Fraction singular",
    fractionPlural: "Fraction plural",
  },
  validation: {
    nmmoeda: {
      required: "Name is required",
      max: "Name must have at most 50 characters",
    },
    dssimbolo: {
      required: "Symbol is required",
      max: "Symbol must have at most 3 characters",
      pattern: "Use only letters, numbers, _ or -",
    },
    fliso: {
      required: "ISO is required",
    },
    qtdecimais: {
      required: "Number of decimal places is required",
      max: "Number of decimal places must be between 0 and 2",
    },
    nmsingular: {
      required: "Singular is required",
      max: "Singular must have at most 50 characters",
    },
    nmplural: {
      required: "Plural is required",
      max: "Plural must have at most 50 characters",
    },
    nmfracaosingular: {
      required: "Singular fraction is required",
      max: "Singular fraction must have at most 50 characters",
    },
    nmfracaoplural: {
      required: "Plural fraction is required",
      max: "Plural fraction must have at most 50 characters",
    },
  },
} as const;

export default enUSMoeda;
