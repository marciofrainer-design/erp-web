import type { Uh, UhAll } from "@/domain/uh/types";
import type { UhRegisterDependencies } from "@/domain/uh/types";
import type { CrudMode } from '@/types';

export type UhRegisterProps = {
  data: Uh;
  mode?: CrudMode;
  onChange: <K extends keyof Uh>(field: K, value: Uh[K]) => void;
  repositories: UhRegisterDependencies<Uh, UhAll>;
};

export type UhTabsProps = {
  mode: CrudMode;
  data: Uh;
  onChange: <K extends keyof Uh>(field: K, value: Uh[K]) => void;
  repositories: UhRegisterDependencies<Uh, UhAll>;
};