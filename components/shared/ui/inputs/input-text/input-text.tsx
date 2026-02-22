import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { InputBase, InputBaseProps } from "../input-base/input-base";
import { FC } from "react";

type rules = {
  required?: string;
  pattern: {
    value: RegExp;
    message: string;
  }
}


export type InputTextProps<T extends FieldValues> = InputBaseProps & {
  control: Control<T>,
  rules?: rules,
  name: Path<T>,
  isSubmitted?: boolean
}

export const InputText = <T extends FieldValues>({
  control,
  rules,
  label,
  placeholder,
  name,
  isSubmitted,
  customIcon,
  ...props
}: InputTextProps<T>) => {


  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {

        const handleBlur = () => {
          field.onBlur();
        }

        const isSuccess =
          !fieldState.error
          && fieldState.isTouched
          && isSubmitted
          && field.value?.length > 0


        return (
          <InputBase
            onChangeText={field.onChange}
            value={field.value}
            label={label}
            onBlur={handleBlur}
            placeholder={placeholder}
            errorText={fieldState.error?.message}
            isSuccess={isSuccess}
            customIcon={customIcon}
            {...props}
          />
        )
      }}
    />
  )
};
