export const lightTheme = {
  mode: 'light' as const,
  colors: {
    input: {
      background: '#ffffff',
      border: '#a8a8a8',
      title: "#433",
      text: '#1e1e1e',
      focus: "#5601a5",
      error: "#fb3434"
    },
    background: '#FFF5F6',
    surfaceSecondary: '#F7E3E9',
    surfaceTertiary: "#E60076",
    text: '#583B49',
    textSecondary: '#987D8B',
    textMuted: '#B9A5AF',
    textInverse: '#FFFFFF',
    primary: '#D65A8A',
    primaryDark: '#B52F70',
    primaryLight: '#F2C5D6',
    border: '#E9B8CA',
    button: {
      primary: {
        background: '#B52F70',
        disabled: '#E8B7CC',
      },
      secondary: {
        background: '#398B70',
        disabled: '#C8C8C8',
      },
      outline: {
        background: '#737373',
        disabled: '#B4B4B4',
      }
    },
    card: {
      backgroundAccent: '#FCECF1',
      borderLight: '#F3DCE5',
    },
    status: {
      success: '#398B70',
      successBackground: '#E1F2EA',
      warning: '#C18A37',
      warningBackground: '#FFF1D9',
      error: '#D94B65',
      errorBackground: '#FCE5E9',
      info: '#648CBF',
      infoBackground: '#E7EFFA',
    }
  }
};

export const darkTheme = {
  mode: 'dark' as const,
  colors: {
    input: {
      background: '#ffffff',
      border: '#a8a8a8',
      title: "#433",
      text: '#1e1e1e',
      focus: "#5601a5",
      error: "#fb3434"
    },
    background: '#211820',
    surfaceSecondary: '#402D3A',
    surfaceTertiary: "#E60076",
    text: '#F8EAF0',
    textSecondary: '#C4AAB8',
    textMuted: '#987E8D',
    textInverse: '#211820',
    primary: '#E77BA8',
    primaryDark: '#D65A8A',
    primaryLight: '#704052',
    border: '#604354',
    button: {
      primary: {
        background: '#D65A8A',
        disabled: '#684153',
      },
      secondary: {
        background: '#65BD98',
        disabled: '#33242F',
      },
      outline: {
        background: '#B4B4B4',
        disabled: '#5A5A5A',
      }
    },
    card: {
      backgroundAccent: '#493441',
      borderLight: '#493441',
    },
    status: {
      success: '#65BD98',
      successBackground: '#29483D',
      warning: '#E4B65F',
      warningBackground: '#493A27',
      error: '#EF8193',
      errorBackground: '#4A2933',
      info: '#8BAFE0',
      infoBackground: '#29394D',
    }
  }
};

export type AppTheme = typeof lightTheme | typeof darkTheme;
export type ThemeMode = "light" | "dark";