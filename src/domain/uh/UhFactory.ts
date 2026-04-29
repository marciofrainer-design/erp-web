import { UhRepository } from "./UhRepository";
import type { Uh, UhAll, UhRegisterDependencies } from "./types";
import { blankUh } from "./consts";
import { getAdapter } from "@/infra/factories/adapterFactory";
import { EdificacaoRepository } from "../edificacao";
import { UhTipoRepository } from "../uhTipo/UhTipoRepository";
import { CaracteristicaRepository } from "../caracteristica/CaracteristicaRepository";
import { AndarRepository } from "../andar/AndarRepository";
import { UHClassificacaoRepository } from "../uhclassificacao/UHClassificacaoRepository";

export const UhFactory = {
  createBlankUh(): Uh {
    return blankUh();
  },
  dependencies(): UhRegisterDependencies<Uh, UhAll> {
    const repository = new UhRepository(getAdapter());
    const edificacaoRepository = new EdificacaoRepository(getAdapter());
    const uhTipoRepository = new UhTipoRepository(getAdapter());
    const caracteristicaRepository = new CaracteristicaRepository(getAdapter());
    const andarRepository = new AndarRepository(getAdapter());
    const uhClassificacaoRepository = new UHClassificacaoRepository(getAdapter());
    return {
      repository,
      edificacaoRepository,
      uhTipoRepository,
      caracteristicaRepository,
      andarRepository,
      uhClassificacaoRepository
    };
  },
};

export default UhFactory;
