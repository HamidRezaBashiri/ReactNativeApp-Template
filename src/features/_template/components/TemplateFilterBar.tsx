import { useTranslation } from 'react-i18next';
import { Chip, Row } from '@shared/components';
import type { TemplateFilter } from '../types/template.schema';

const FILTERS: readonly TemplateFilter[] = ['all', 'active', 'archived'] as const;

export interface TemplateFilterBarProps {
  value: TemplateFilter;
  onChange: (next: TemplateFilter) => void;
}

export function TemplateFilterBar({ value, onChange }: TemplateFilterBarProps) {
  const { t } = useTranslation('common');

  const renderFilterLabel = (filter: TemplateFilter): string => {
    if (filter === 'active') {
      return t('templateActiveFilter');
    }
    if (filter === 'archived') {
      return t('templateArchivedFilter');
    }
    return t('templateAllFilter');
  };

  return (
    <Row gap="sm" wrap>
      {FILTERS.map((item) => (
        <Chip
          key={item}
          label={renderFilterLabel(item)}
          selected={value === item}
          onPress={() => onChange(item)}
          testID={`template-filter-${item}`}
        />
      ))}
    </Row>
  );
}
