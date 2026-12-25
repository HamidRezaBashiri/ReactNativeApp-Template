import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native-unistyles';
import {
  AppText,
  Container,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  Stack,
} from '@shared/components';
import { TemplateFilterBar } from '../components/TemplateFilterBar';
import { TemplateItemCard } from '../components/TemplateItemCard';
import { TemplateNoteForm } from '../components/TemplateNoteForm';
import { useTemplate } from '../hooks/useTemplate';
import type { TemplateItem } from '../types/template.schema';

export function TemplateScreen() {
  const { t } = useTranslation(['common', 'error']);
  const { filter, setFilter, items, isLoading, isRefetching, error, refetch, form, submitNote } =
    useTemplate();

  const renderBody = () => {
    if (isLoading) {
      return <LoadingState label={t('common:loading')} testID="template-loading" />;
    }

    if (error) {
      return (
        <ErrorState
          title={t('common:errorTitle')}
          description={t(error.messageKey)}
          retryLabel={t('common:retry')}
          onRetry={() => {
            void refetch();
          }}
          testID="template-error"
        />
      );
    }

    if (items.length === 0) {
      return (
        <EmptyState
          title={t('common:templateEmptyTitle')}
          description={t('common:templateEmptyDescription')}
          actionLabel={t('common:retry')}
          onAction={() => {
            void refetch();
          }}
          testID="template-empty"
        />
      );
    }

    return (
      <FlashList<TemplateItem>
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TemplateItemCard item={item} />}
        refreshing={isRefetching}
        onRefresh={() => {
          void refetch();
        }}
        testID="template-list"
      />
    );
  };

  return (
    <Screen padded={false} edges={['left', 'right']} testID="template-screen">
      <Container style={styles.container}>
        <Stack gap="lg" style={styles.content}>
          <Stack gap="xs">
            <AppText variant="title">{t('common:templateTitle')}</AppText>
            <AppText variant="body" tone="secondary">
              {t('common:templateSubtitle')}
            </AppText>
          </Stack>

          <TemplateFilterBar value={filter} onChange={setFilter} />
          <TemplateNoteForm form={form} onSubmit={submitNote} />

          <View style={styles.listWrapper}>{renderBody()}</View>
        </Stack>
      </Container>
    </Screen>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  content: {
    flex: 1,
  },
  listWrapper: {
    flex: 1,
  },
}));
