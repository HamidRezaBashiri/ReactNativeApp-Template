import type { TemplateFilter } from '../types/template.schema';

export const templateKeys = {
  all: ['template'] as const,
  lists: () => [...templateKeys.all, 'list'] as const,
  list: (filter: TemplateFilter) => [...templateKeys.lists(), { filter }] as const,
  detail: (id: string) => [...templateKeys.all, 'detail', id] as const,
};
