import * as MdIcons from 'react-icons/md';
import * as AiIcons from 'react-icons/ai';
import type {ElementType} from "react";

export type IconName = keyof typeof MdIcons | keyof typeof AiIcons;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

export function Icon({
                       name,
                       size = 24,
                       color = 'currentColor',
                     }: IconProps) {
  const IconComponent =
      (MdIcons as Record<string, ElementType>)[name] ||
      (AiIcons as Record<string, ElementType>)[name];

  if (!IconComponent) return null;

  return <IconComponent size={size} color={color}/>;
}