export const ACCESS_TOKEN_KEY = 'access_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';

export const hexToRgba = (hex: string, opacity = 1) => {
  const value = hex.replace("#", "");

  const fullHex = value.length === 3
      ? value.split("").map(char => char + char).join("")
      : value;

  const r = parseInt(fullHex.substring(0, 2), 16);
  const g = parseInt(fullHex.substring(2, 4), 16);
  const b = parseInt(fullHex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};