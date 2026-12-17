import {Icon, type IconName} from "@/shared/components/Icon.tsx";
import type {CSSProperties} from "react";

type ButtonIconType = {
  name: IconName;
  color?: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
  onClick: () => void;
};

export const ButtonIcon = ({onClick, name, className, style, color, size}: ButtonIconType) => {
  return (
      <div className={`btn-icon${className ? " " + className : ""}`} style={style} onClick={onClick}>
        <Icon name={name} color={color} size={size}/>
      </div>
  );
}