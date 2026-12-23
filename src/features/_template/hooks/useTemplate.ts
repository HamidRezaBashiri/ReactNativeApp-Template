import { useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toAppError } from '@shared/api';
import { useTemplateQuery } from '../api/useTemplateQuery';
import { useTemplateFilterStore } from '../store/useTemplateFilterStore';
import {
  type CreateTemplateNoteInput,
  CreateTemplateNoteSchema,
  type TemplateItem,
} from '../types/template.schema';

export function useTemplate() {
  const filter = useTemplateFilterStore((s) => s.filter);
  const localNotes = useTemplateFilterStore((s) => s.localNotes);
  const setFilter = useTemplateFilterStore((s) => s.setFilter);
  const addLocalNote = useTemplateFilterStore((s) => s.addLocalNote);

  const query = useTemplateQuery(filter);

  const form = useForm<CreateTemplateNoteInput>({
    resolver: zodResolver(CreateTemplateNoteSchema),
    defaultValues: { title: '' },
  });

  const items: TemplateItem[] = useMemo(() => {
    const serverItems = query.data ?? [];
    if (filter === 'archived') {
      return serverItems;
    }
    const noteItems: TemplateItem[] = localNotes.map((title, index) => ({
      id: `local-${index}-${title}`,
      title,
      summary: title,
      status: 'active',
    }));
    return [...noteItems, ...serverItems];
  }, [filter, localNotes, query.data]);

  const submitNote = form.handleSubmit((values) => {
    addLocalNote(values.title);
    form.reset({ title: '' });
  });

  const error = query.error ? toAppError(query.error) : null;

  return {
    filter,
    setFilter,
    items,
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    error,
    refetch: query.refetch,
    form,
    submitNote,
  };
}
