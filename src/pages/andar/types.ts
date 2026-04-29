import type { Andar } from "@/domain/andar/types";
import type { CrudMode } from '@/types';

export type AndarRegisterProps = {
  data: Andar;
  mode?: CrudMode;
  onChange: <K extends keyof Andar>(field: K, value: Andar[K]) => void;
};
