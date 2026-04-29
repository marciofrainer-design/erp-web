import { useAppTranslation } from '@/i18n/useAppTranslation';
import type { CrudPageBaseProps } from './types';
import { useTranslatedColumns } from '@/hooks';
import type { EntityBase } from '@/types';
import CrudPage from './CrudPage';

export const CrudPageBase = <T extends EntityBase, TList extends EntityBase = T>({
    namespace,
    columns,
    onModeChange,
    ...props
}: CrudPageBaseProps<T, TList>) => {
    const { t } = useAppTranslation(namespace);
    const tableColumns = useTranslatedColumns(namespace, columns);

    return (
        <CrudPage<T, TList>
            title={t('crud.title')}
            pageDescription={t('crud.subtitle')}
            tableColumns={tableColumns}
            onModeChange={onModeChange}
            {...props}
        />
    )
}