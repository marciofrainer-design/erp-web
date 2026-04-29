import type { Moeda_Emp } from "@/domain/moeda/types";
import type { Moeda } from "@/domain/moeda/types"


export const blankMoeda_Emp = <T extends Moeda_Emp>() => ({
  idempresa: 0,
  flsituacao: 1
} as T);

export const blankMoeda = <T = Moeda> () => ({
  idmoeda: -1,
  nmmoeda: '',
  dssimbolo: '',
  nmsingular: '',
  nmplural: '',
  nmfracaosingular: '',
  nmfracaoplural: '',
  qtdecimais: 2,
  fliso: null,
  cadastro_emp: [blankMoeda_Emp()]
} as T);
