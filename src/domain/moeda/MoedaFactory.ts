import { DataSnapAdapter } from "@/infra/api/service";
import type { Moeda } from "./types";
import type { CrudRegisterDependencies } from "@/components/crud/types";
import { blankMoeda } from "./consts";
import { MoedaRepository } from "./MoedaRepository";

export const MoedaFactory = {
  createBlankMoeda(): Moeda {
    return blankMoeda() as Moeda;
  },
  dependencies(): CrudRegisterDependencies<Moeda> {
    const adapter = new DataSnapAdapter();
    const repository = new MoedaRepository(adapter, "idmoeda");
    return { repository };
  }
};

export default MoedaFactory;
