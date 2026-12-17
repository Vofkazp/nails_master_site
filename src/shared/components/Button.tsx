import type {CSSProperties} from "react";
import {useTheme} from "@/context/useTheme.ts";
import {hexToRgba} from "@/context/functions.ts";

type ButtonProps = {
  title: string;
  buttonType: "primary" | "secondary" | "outline";
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
  onClick: () => void;
}

export const Button = ({title, className, style, disabled = false, buttonType, onClick}: ButtonProps) => {
  const {theme} = useTheme();

  return (
      <button
          className={`btn${className ? " " + className : ""}`}
          style={{
            backgroundColor: disabled ? hexToRgba(theme.colors.button[buttonType].disabled, .2) : hexToRgba(theme.colors.button[buttonType].background, .4),
            borderColor: disabled ?  theme.colors.button[buttonType].disabled : theme.colors.button[buttonType].background,
            color: disabled ?  theme.colors.button[buttonType].disabled : theme.colors.button[buttonType].background,
            ...style
          }}
          type="button"
          onClick={onClick}
          disabled={disabled}
      >
        {title}
      </button>
  );
}