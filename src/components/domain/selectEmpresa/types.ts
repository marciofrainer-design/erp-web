import type { EmpresaRepository } from "@/domain/empresa/EmpresaRepository";

type SelectEmpresaProps = {
  onSelect: (id: string) => void;
  value?: string | null;
  disabled?: boolean;
  repository?: EmpresaRepository;
};

export type { SelectEmpresaProps };