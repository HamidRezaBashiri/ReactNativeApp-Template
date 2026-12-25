import { View } from 'react-native';
import { Controller, type UseFormReturn } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native-unistyles';
import { Button, Input, Row } from '@shared/components';
import type { CreateTemplateNoteInput } from '../types/template.schema';

export interface TemplateNoteFormProps {
  form: UseFormReturn<CreateTemplateNoteInput>;
  onSubmit: () => Promise<void> | void;
}

export function TemplateNoteForm({ form, onSubmit }: TemplateNoteFormProps) {
  const { t } = useTranslation('common');

  return (
    <Row gap="sm" align="start">
      <View style={styles.inputFlex}>
        <Controller
          control={form.control}
          name="title"
          render={({ field: { onChange, onBlur, value }, fieldState }) => (
            <Input
              placeholder={t('templateAddNotePlaceholder')}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={
                fieldState.error?.message === 'common:templateValidationMin'
                  ? t('templateValidationMin')
                  : undefined
              }
              testID="template-note-input"
            />
          )}
        />
      </View>
      <Button
        label={t('templateAddNoteSubmit')}
        size="md"
        onPress={() => {
          void onSubmit();
        }}
        testID="template-note-submit"
      />
    </Row>
  );
}

const styles = StyleSheet.create({
  inputFlex: {
    flex: 1,
  },
});
