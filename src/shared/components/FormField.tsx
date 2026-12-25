import type { RefObject } from 'react';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Input, type InputProps, type InputRef } from './Input';

export interface FormFieldProps<TFieldValues extends FieldValues> extends Omit<
  InputProps,
  'value' | 'onChangeText' | 'onBlur' | 'error'
> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  inputRef?: RefObject<InputRef | null>;
  nextInputRef?: RefObject<InputRef | null>;
}

/**
 * Typed React Hook Form wrapper over `Input`.
 * Translates validation error messages when they match i18n keys (`namespace:key`).
 */
export function FormField<TFieldValues extends FieldValues>({
  control,
  name,
  inputRef,
  nextInputRef,
  onSubmitEditing,
  returnKeyType,
  ...inputProps
}: FormFieldProps<TFieldValues>) {
  const { t } = useTranslation();

  const resolveError = (message: string | undefined): string | undefined => {
    if (!message) {
      return undefined;
    }
    return t(message as never, { defaultValue: message });
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState }) => (
        <Input
          ref={inputRef}
          value={typeof value === 'string' ? value : ''}
          onChangeText={onChange}
          onBlur={onBlur}
          error={resolveError(fieldState.error?.message)}
          returnKeyType={returnKeyType ?? (nextInputRef ? 'next' : 'done')}
          onSubmitEditing={(event) => {
            onSubmitEditing?.(event);
            if (nextInputRef?.current) {
              nextInputRef.current.focus();
            }
          }}
          {...inputProps}
        />
      )}
    />
  );
}
