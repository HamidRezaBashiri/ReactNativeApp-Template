import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native-unistyles';
import { AppText, Badge, Card, Row } from '@shared/components';
import type { TemplateItem } from '../types/template.schema';

export interface TemplateItemCardProps {
  item: TemplateItem;
}

export function TemplateItemCard({ item }: TemplateItemCardProps) {
  const { t } = useTranslation('common');
  const isActive = item.status === 'active';

  return (
    <Card variant="elevated" padding="lg" style={styles.card} testID={`template-item-${item.id}`}>
      <Row justify="between" align="center" gap="sm" style={styles.header}>
        <AppText variant="subtitle" style={styles.title}>
          {item.title}
        </AppText>
        <Badge
          label={isActive ? t('templateStatusActive') : t('templateStatusArchived')}
          tone={isActive ? 'success' : 'neutral'}
        />
      </Row>
      <AppText variant="body" tone="secondary">
        {item.summary}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create((theme) => ({
  card: {
    marginBottom: theme.spacing.md,
  },
  header: {
    marginBottom: theme.spacing.xs,
  },
  title: {
    flex: 1,
  },
}));
