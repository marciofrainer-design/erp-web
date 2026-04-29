import { getSelectedEmpresaId } from "@/context/empresa/empresaSelection";
import type { Andar } from "@/domain/andar/types";

export const blankAndar = <T extends Andar>() =>
  ({
    idandar: 0,
    idempresa: parseInt(getSelectedEmpresaId() || "0"),
    cdandar: "",
    nmandar: "",
    isativo: 1,
  }) as unknown as T;