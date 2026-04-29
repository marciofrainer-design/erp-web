import { RepositoryBase } from '@/infra/repository/repositoryBase';
import { DataSnapAdapter } from '@infra/api/service';
import type { Moeda, Moeda_Emp } from './types';
import { ControllerPrefix, ControllerSuffix } from '@/consts';
import { getSelectedEmpresaId } from "@/context/empresa/empresaSelection";
import { EmpresaRepository } from '../empresa/EmpresaRepository';
import { getAdapter } from '@/infra/factories/adapterFactory'; 

const typeName = 'moedaCad';

export class MoedaRepository extends RepositoryBase<Moeda> {

  private empresaRepository: EmpresaRepository;

  constructor(api: DataSnapAdapter, primaryKeyName: string) {
    super(api, `${ControllerPrefix}${typeName}${ControllerSuffix}`, primaryKeyName);
    this.empresaRepository = new EmpresaRepository(getAdapter());
  }

  override async save(data: Moeda): Promise<void> {
    const rawId = getSelectedEmpresaId(); // string | null
    const empresaId = rawId !== null ? parseInt(rawId) : 0;
    data.cadastro_emp = [];
    
    const { data: empresas } = await this.empresaRepository.getAll({ page: 1, pageCount: 1, limit: -1 });

    data.cadastro_emp = empresas.map((empresa) => ({
      flsituacao: empresa.idempresa === empresaId ? 1 : 0,
      idempresa: empresa.idempresa,
    }) as Moeda_Emp);
    
    return super.save(data); 
  }
}