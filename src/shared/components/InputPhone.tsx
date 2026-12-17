import {type CSSProperties, useState} from "react";
import {useTranslation} from "react-i18next";
import {IMaskInput} from "react-imask";
import {useTheme} from "@/context/useTheme.ts";
import {hexToRgba} from "@/context/functions.ts";

type inputPhoneType = {
  title: string;
  value: string;
  name: string;
  mask: string;
  placeholder: string;
  digitsCount: number;
  style?: CSSProperties;
  onChange: (name: string, value: string, status: boolean) => void;
}

export const InputPhone = ({
                             title,
                             name,
                             value,
                             mask,
                             placeholder,
                             style,
                             digitsCount,
                             onChange
                           }: inputPhoneType) => {
  const {t} = useTranslation();
  const {theme} = useTheme();
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState(false);
  const [textError, setTextError] = useState(t("input.phone.requiredText"));

  const validateInput = (value: string) => {
    let message = '';
    if (!value.trim()) {
      message = t('input.phone.requiredText');
    } else if (value.replace(/\D/g, '').length !== 12) {
      message = t('input.phone.phoneInvalid');
    }
    setTextError(message);
    setError(Boolean(message));
    return !message;
  };

  const handleChange = (value: string) => {
    setError(false);
    const isValid = value.replace(/\D/g, '').length === digitsCount;
    onChange(name, value.replace(/[^\d+]/g, ''), isValid);
  };

  const handleBlur = () => {
    setFocused(false);
    validateInput(value);
  };

  return (
      <div className="input" style={style}>
        <p className="input-title" style={{color: theme.colors.input.title}}>{title}</p>
        <div
            className="input-block"
            style={{
              borderColor: error ? theme.colors.input.error : focused ? theme.colors.input.focus : theme.colors.input.border,
              backgroundColor: theme.colors.input.background,
              borderWidth: focused || error ? 2 : 1,
              padding: focused ? 0 : 1,
              boxShadow: error ? `0 0 6px 1px ${hexToRgba(theme.colors.input.error, .3)}` :
                  focused
                      ? `0 0 6px 1px ${hexToRgba(theme.colors.input.focus, .3)}`
                      : 'none',
            }}
        >
          <IMaskInput
              className="input-item"
              style={{color: error ? theme.colors.input.error : theme.colors.input.text}}
              value={value}
              onAccept={(value) => handleChange(value)}
              onFocus={() => setFocused(true)}
              onBlur={handleBlur}
              type="tel"
              mask={mask}
              placeholder={placeholder}
              required
          />
        </div>
        <p className="input-error" style={{color: theme.colors.input.error}}>{error && textError}</p>
      </div>
  );
}