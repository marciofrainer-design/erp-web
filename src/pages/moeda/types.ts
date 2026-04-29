import type { Moeda } from "@/domain/moeda/types";
import type { CrudMode } from '@/types';

export type MoedaRegisterProps = {
  data: Moeda;
  mode?: CrudMode;
  onChange: <K extends keyof Moeda>(field: K, value: Moeda[K]) => void;
};
