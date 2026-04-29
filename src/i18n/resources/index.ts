import enUSAndar from "./en-US/andar";
import enUSCommon from "./en-US/common";
import enUSCrud from "./en-US/crud";
import enUSLogin from "./en-US/login";
import enUSTools from "./en-US/tools";
import enUSUh from "./en-US/uh";
import enUSEdificacao from "./en-US/edificacao";
import enUSUhclassificacao from "./en-US/uhclassificacao";
import enUSCaracteristica from "./en-US/caracteristica";
import esESAndar from "./es-ES/andar";
import esESCommon from "./es-ES/common";
import esESCrud from "./es-ES/crud";
import esESLogin from "./es-ES/login";
import esESTools from "./es-ES/tools";
import esESUh from "./es-ES/uh";
import esESEdificacao from "./es-ES/edificacao";
import esESUhclassificacao from "./es-ES/uhclassificacao";
import esESCaracteristica from "./es-ES/caracteristica";
import ptBRAndar from "./pt-BR/andar";
import ptBRCommon from "./pt-BR/common";
import ptBRCrud from "./pt-BR/crud";
import ptBRLogin from "./pt-BR/login";
import ptBRTools from "./pt-BR/tools";
import ptBRUh from "./pt-BR/uh";
import ptBREdificacao from "./pt-BR/edificacao";
import ptBRUhclassificacao from "./pt-BR/uhclassificacao";
import ptBRCaracteristica from "./pt-BR/caracteristica";
import ptBRComponents from "./pt-BR/components";
import enUSComponents from "./en-US/components";
import esESComponents from "./es-ES/components";
import ptBRMoeda from "./pt-BR/moeda";
import esESMoeda from "./es-ES/moeda";
import enUSMoeda from "./en-US/moeda";

export const resources = {
  "pt-BR": {
    andar: ptBRAndar,
    common: ptBRCommon,
    crud: ptBRCrud,
    login: ptBRLogin,
    tools: ptBRTools,
    uh: ptBRUh,
    edificacao: ptBREdificacao,
    uhclassificacao: ptBRUhclassificacao,
    caracteristica: ptBRCaracteristica,
    components: ptBRComponents,
    moeda: ptBRMoeda,
  },
  "en-US": {
    andar: enUSAndar,
    common: enUSCommon,
    crud: enUSCrud,
    login: enUSLogin,
    tools: enUSTools,
    uh: enUSUh,
    edificacao: enUSEdificacao,
    uhclassificacao: enUSUhclassificacao,
    caracteristica: enUSCaracteristica,
    components: enUSComponents,
    moeda: enUSMoeda,
  },
  "es-ES": {
    andar: esESAndar,
    common: esESCommon,
    crud: esESCrud,
    login: esESLogin,
    tools: esESTools,
    uh: esESUh,
    edificacao: esESEdificacao,
    uhclassificacao: esESUhclassificacao,
    caracteristica: esESCaracteristica,
    components: esESComponents,
    moeda: esESMoeda,
  },
} as const;

export const fallbackLng = "pt-BR";
export const defaultNS = "common";
export const supportedLngs = Object.keys(resources) as Array<keyof typeof resources>;

export type AppLanguage = keyof typeof resources;
export type AppResources = (typeof resources)["pt-BR"];
