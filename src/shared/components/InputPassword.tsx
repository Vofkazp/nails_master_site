import {type ChangeEvent, type CSSProperties, useState} from "react";
import {useTranslation} from "react-i18next";
import {useTheme} from "@/context/useTheme.ts";
import {hexToRgba} from "@/context/functions.ts";
import {ButtonIcon} from "@/shared/components/ButtonIcon.tsx";

type inputPasswordType = {
  title: string;
  value: string;
  name: string;
  style?: CSSProperties;
  onChange: (name: string, value: string, status: boolean) => void;
}

export const InputPassword = ({
                                title,
                                name,
                                value,
                                style,
                                onChange
                              }: inputPasswordType) => {
  const {t} = useTranslation();
  const {theme} = useTheme();
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState(false);
  const [visible, setVisible] = useState(false);
  const [textError, setTextError] = useState(t("input.password.requiredText"));
  // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])[A-Za-z\d!@#$%^&*]{4,}$/;

  const validateInput = (value: string) => {

    let message = '';
    if (!value.trim()) {
      message = t('input.password.requiredText');
    } else if (!passwordRegex.test(value)) {
      message = t('input.password.invalid');
    }
    setTextError(message);
    setError(Boolean(message));
    return !message;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setError(false);
    const value = event.target.value;
    const status = passwordRegex.test(value);
    onChange(name, value, status);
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
          <input
              className="input-item"
              style={{color: error ? theme.colors.input.error : theme.colors.input.text}}
              value={value}
              onChange={handleChange}
              onFocus={() => setFocused(true)}
              onBlur={handleBlur}
              type={visible ? "text" : "password"}
          />
          <ButtonIcon
              className="password-icon"
              style={{
                top: focused || error ? 11 : 12,
                right: focused || error ? 11 : 12,
                color: error ? theme.colors.input.error : focused ? theme.colors.input.focus : theme.colors.input.border
              }}
              name={visible ? "AiOutlineEyeInvisible" : "AiOutlineEye"}
              onClick={() => setVisible(prev => !prev)}
          />
        </div>
        <p className="input-error" style={{color: theme.colors.input.error}}>{error && textError}</p>
      </div>
  );
}