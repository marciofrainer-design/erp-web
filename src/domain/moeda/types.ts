import type { Column, EntityBase } from "@/types";
import { FieldType } from "@/types";

import {
  WIDTH_INTEGER_COLUMN,
  WIDTH_STRING_COLUMN,
  WIDTH_BOOLEAN_COLUMN,
  WIDTH_SHORTSTRING_COLUMN,
} from "@/consts";
import type { Repository } from "@/infra/interface/types";


export type Moeda_Emp = EntityBase & {
  idmoeda_emp: number;
  idempresa: number;
  flsituacao: number;
};

export type Moeda = EntityBase & {
  idmoeda: number;
  nmmoeda: string;
  dssimbolo: string;
  nmsingular: string;
  nmplural: string;
  nmfracaosingular: string;
  nmfracaoplural: string;
  qtdecimais: number;
  fliso: number;
  cadastro_emp: Moeda_Emp[];
};

export const MOEDA_LABEL_KEYS = {
  keyName: "crud.fields.keyName",
  nameLabel: "crud.fields.nameLabel",
  situation: "crud.fields.situation",
  company: "crud.fields.company",
  symbol: "crud.fields.symbol",
  iso: "crud.fields.iso",
  singular: "crud.fields.singular",
  plural: "crud.fields.plural",
  fractionSingular: "crud.fields.fractionSingular",
  fractionPlural: "crud.fields.fractionPlural",
} as const;

export type MoedaColumnDefinition = Omit<Column<Moeda>, "label"> & {
  labelKey: (typeof MOEDA_LABEL_KEYS)[keyof typeof MOEDA_LABEL_KEYS];
};

export const MoedaColumns: MoedaColumnDefinition[] = [
  {
    labelKey: MOEDA_LABEL_KEYS.keyName,
    field: "idmoeda",
    width: WIDTH_INTEGER_COLUMN,
    type: FieldType.NUMBER,
  },
  {
    labelKey: MOEDA_LABEL_KEYS.nameLabel,
    field: "nmmoeda",
    width: WIDTH_STRING_COLUMN,
    type: FieldType.STRING,
  },
  {
    labelKey: MOEDA_LABEL_KEYS.situation,
    field: "flsituacao",
    width: WIDTH_BOOLEAN_COLUMN,
    type: FieldType.BOOLEAN,
  },
  {
    labelKey: MOEDA_LABEL_KEYS.company,
    field: "empresa_dsabreviatura",
    width: WIDTH_SHORTSTRING_COLUMN,
    type: FieldType.STRING,
  },
  {
    labelKey: MOEDA_LABEL_KEYS.symbol,
    field: "dssimbolo",
    width: WIDTH_SHORTSTRING_COLUMN,
    type: FieldType.STRING,
  },
];

export type MoedaDependencies = {
  MoedaRepository: Repository<Moeda>;
};

