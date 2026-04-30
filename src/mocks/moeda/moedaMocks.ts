import type { Moeda } from "@/domain/moeda/types";
import type { PaginationQueryParams } from "@/infra/interface/types";
import { paginate } from "@/mocks/MockAdapter";

type MoedaRow = Moeda & {
  id: number;
  flsituacao: number;
  empresa_dsabreviatura: string;
};

let store: MoedaRow[] = [
  {
    id: 1,
    idmoeda: 1,
    nmmoeda: "Real",
    dssimbolo: "R$",
    nmsingular: "real",
    nmplural: "reais",
    nmfracaosingular: "centavo",
    nmfracaoplural: "centavos",
    qtdecimais: 2,
    fliso: 1,
    flsituacao: 1,
    empresa_dsabreviatura: "HT01",
    cadastro_emp: [{ idmoeda_emp: 1, idempresa: 1, flsituacao: 1 }],
  },
  {
    id: 2,
    idmoeda: 2,
    nmmoeda: "Dolar Americano",
    dssimbolo: "$",
    nmsingular: "dolar",
    nmplural: "dolares",
    nmfracaosingular: "cent",
    nmfracaoplural: "cents",
    qtdecimais: 2,
    fliso: 2,
    flsituacao: 1,
    empresa_dsabreviatura: "HT02",
    cadastro_emp: [{ idmoeda_emp: 2, idempresa: 2, flsituacao: 1 }],
  },
  {
    id: 3,
    idmoeda: 3,
    nmmoeda: "Euro",
    dssimbolo: "EUR",
    nmsingular: "euro",
    nmplural: "euros",
    nmfracaosingular: "centimo",
    nmfracaoplural: "centimos",
    qtdecimais: 2,
    fliso: 3,
    flsituacao: 1,
    empresa_dsabreviatura: "HT03",
    cadastro_emp: [{ idmoeda_emp: 3, idempresa: 3, flsituacao: 1 }],
  },
];

let nextId = store.length + 1;

export const mockMoedaRoutes = {
  GetAll: (params?: unknown) => paginate(store, params as PaginationQueryParams),

  GetById: (params?: unknown) => {
    const id = params as number;
    return store.find((m) => m.idmoeda === id) ?? null;
  },

  "": {
    POST: (body?: unknown) => {
      const data = body as Moeda;
      const nova: MoedaRow = {
        ...data,
        id: nextId,
        idmoeda: nextId,
        flsituacao: 1,
        empresa_dsabreviatura: "HT01",
      };
      nextId += 1;
      store.push(nova);
    },
    PUT: (body?: unknown) => {
      const data = body as Moeda;
      store = store.map((m) => (m.idmoeda === data.idmoeda ? { ...m, ...data } : m));
    },
    DELETE: (params?: unknown) => {
      const id = params as number;
      store = store.filter((m) => m.idmoeda !== id);
    },
  },
};
