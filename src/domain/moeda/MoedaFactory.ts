import type { Moeda } from "./types";
import type { CrudRegisterDependencies } from "@/components/crud/types";
import { blankMoeda } from "./consts";
import { MoedaRepository } from "./MoedaRepository";
import { getAdapter } from "@/infra/factories/adapterFactory";

export const MoedaFactory = {
  createBlankMoeda(): Moeda {
    return blankMoeda() as Moeda;
  },
  dependencies(): CrudRegisterDependencies<Moeda> {
    const repository = new MoedaRepository(getAdapter(), "idmoeda");
    return { repository };
  }
};

export default MoedaFactory;
