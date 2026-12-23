import { z } from 'zod';

export const TemplateStatusSchema = z.enum(['active', 'archived']);
export type TemplateStatus = z.infer<typeof TemplateStatusSchema>;

export const TemplateFilterSchema = z.enum(['all', 'active', 'archived']);
export type TemplateFilter = z.infer<typeof TemplateFilterSchema>;

export const TemplateItemDtoSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string(),
  status: TemplateStatusSchema,
});
export type TemplateItemDto = z.infer<typeof TemplateItemDtoSchema>;

export const TemplateItemListDtoSchema = z.array(TemplateItemDtoSchema);

export interface TemplateItem {
  id: string;
  title: string;
  summary: string;
  status: TemplateStatus;
}

export function mapTemplateItem(dto: TemplateItemDto): TemplateItem {
  return {
    id: dto.id,
    title: dto.title,
    summary: dto.summary,
    status: dto.status,
  };
}

export const CreateTemplateNoteSchema = z.object({
  title: z.string().trim().min(2, 'common:templateValidationMin'),
});
export type CreateTemplateNoteInput = z.infer<typeof CreateTemplateNoteSchema>;
