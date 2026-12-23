import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native-unistyles';
import {
  AppText,
  Button,
  Chip,
  Container,
  EmptyState,
  ErrorState,
  Input,
  LoadingState,
  Row,
  Screen,
  Stack,
} from '@shared/components';
import { TemplateItemCard } from '../components/TemplateItemCard';
import { useTemplate } from '../hooks/useTemplate';
import type { TemplateFilter, TemplateItem } from '../types/template.schema';

const FILTERS: readonly TemplateFilter[] = ['all', 'active', 'archived'] as const;

export function TemplateScreen() {
  const { t } = useTranslation(['common', 'error']);
  const { filter, setFilter, items, isLoading, isRefetching, error, refetch, form, submitNote } =
    useTemplate();

  const renderFilterLabel = (value: TemplateFilter): string => {
    if (value === 'active') {
      return t('common:templateActiveFilter');
    }
    if (value === 'archived') {
      return t('common:templateArchivedFilter');
    }
    return t('common:templateAllFilter');
  };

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

          <Row gap="sm" wrap>
            {FILTERS.map((item) => (
              <Chip
                key={item}
                label={renderFilterLabel(item)}
                selected={filter === item}
                onPress={() => setFilter(item)}
                testID={`template-filter-${item}`}
              />
            ))}
          </Row>

          <Row gap="sm" align="start">
            <View style={styles.inputFlex}>
              <Controller
                control={form.control}
                name="title"
                render={({ field: { onChange, onBlur, value }, fieldState }) => (
                  <Input
                    placeholder={t('common:templateAddNotePlaceholder')}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={
                      fieldState.error?.message === 'common:templateValidationMin'
                        ? t('common:templateValidationMin')
                        : undefined
                    }
                    testID="template-note-input"
                  />
                )}
              />
            </View>
            <Button
              label={t('common:templateAddNoteSubmit')}
              size="md"
              onPress={() => {
                void submitNote();
              }}
              testID="template-note-submit"
            />
          </Row>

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
  inputFlex: {
    flex: 1,
  },
  listWrapper: {
    flex: 1,
  },
}));
