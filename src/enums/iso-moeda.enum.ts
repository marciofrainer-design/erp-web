export enum ISOMoeda {
  BRL,
  USD,
  EUR,
  ARS,
  PYG,
  UYU,
  GBP,
  CAD,
  CLP,
  COP,
  MXN,
  PEN
};

export const ISOMoedaLabel: Record<ISOMoeda, string> = {
  [ISOMoeda.BRL]: 'BRL - Real (BRL)',
  [ISOMoeda.USD]: 'USD - Dólar Americano (USD)',
  [ISOMoeda.EUR]: 'EUR - Euro (EUR)',
  [ISOMoeda.ARS]: 'ARS - Peso Argentino (ARS)',
  [ISOMoeda.PYG]: 'PYG - Guarani (PYG)',
  [ISOMoeda.UYU]: 'UYU - Peso Uruguaio (UYU)',
  [ISOMoeda.GBP]: 'GBP - Libra Esterlina (GBP)',
  [ISOMoeda.CAD]: 'CAD - Dólar Canadense (CAD)',
  [ISOMoeda.CLP]: 'CLP - Peso Chileno (CLP)',
  [ISOMoeda.COP]: 'COP - Peso Colombiano (COP)',
  [ISOMoeda.MXN]: 'MXN - Peso Mexicano (MXN)',
  [ISOMoeda.PEN]: 'PEN - Nuevo Sol (PEN)',
};

export const ISOMoedaOptions = Object.entries(ISOMoedaLabel).map(([value, label]) => ({
  value: Number(value),
  label,
}));

export const ISOMoedaValues = ISOMoedaOptions.map((o) => o.value);