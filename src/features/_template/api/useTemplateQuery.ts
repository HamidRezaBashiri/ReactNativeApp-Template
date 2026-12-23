import { useQuery } from '@tanstack/react-query';
import i18n from '@i18n';
import { env, toAppError } from '@shared/api';
import { services } from '@shared/services';
import {
  type TemplateFilter,
  type TemplateItem,
  TemplateItemListDtoSchema,
  mapTemplateItem,
} from '../types/template.schema';
import { templateKeys } from './template.keys';

function buildSampleItems(): TemplateItem[] {
  return [
    {
      id: '1',
      title: i18n.t('common:sampleItem1Title'),
      summary: i18n.t('common:sampleItem1Summary'),
      status: 'active',
    },
    {
      id: '2',
      title: i18n.t('common:sampleItem2Title'),
      summary: i18n.t('common:sampleItem2Summary'),
      status: 'active',
    },
    {
      id: '3',
      title: i18n.t('common:sampleItem3Title'),
      summary: i18n.t('common:sampleItem3Summary'),
      status: 'archived',
    },
  ];
}

export async function fetchTemplateItems(filter: TemplateFilter): Promise<TemplateItem[]> {
  try {
    if (env.API_BASE_URL === 'https://api.example.com' && env.DATA_PROVIDER === 'rest') {
      const sample = buildSampleItems();
      return filter === 'all' ? sample : sample.filter((item) => item.status === filter);
    }

    const raw = await services.data.list<unknown>(
      'template-items',
      filter === 'all' ? undefined : { filters: { status: filter } },
    );
    return TemplateItemListDtoSchema.parse(raw).map(mapTemplateItem);
  } catch (error) {
    throw toAppError(error);
  }
}

export function useTemplateQuery(filter: TemplateFilter) {
  return useQuery({
    queryKey: templateKeys.list(filter),
    queryFn: () => fetchTemplateItems(filter),
  });
}
