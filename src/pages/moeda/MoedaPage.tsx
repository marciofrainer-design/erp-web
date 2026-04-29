import { MoedaColumns } from "@/domain/moeda/types";
import { CrudPageBase } from "@/components/crud";
import { MoedaRegister } from "./MoedaRegister";
import { MoedaFactory } from "@/domain/moeda";
import { moedaRegisterSchema } from "@/domain/moeda/validation";
import type { DomainCrudPageProps } from '@/types';

export function MoedaPage({ onModeChange }: DomainCrudPageProps) {
  return (
    <CrudPageBase
      namespace='moeda'
      columns={MoedaColumns}
      createNewItem={MoedaFactory.createBlankMoeda}
      onModeChange={() => onModeChange}
      dependencies={MoedaFactory.dependencies()}
      validate={(data) => moedaRegisterSchema.safeParse(data).success}
      register={({ mode, data, onChange }) => (
        <MoedaRegister mode={mode} data={data} onChange={onChange} />
      )}
    />
  );
}
