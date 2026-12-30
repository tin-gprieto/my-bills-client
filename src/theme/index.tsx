// Los colores viven en themes.json: ahí se agregan temas nuevos.
import { createContext, type ReactNode, useContext, useMemo } from 'react';

import definitions from './themes.json';

export type ThemeName = keyof typeof definitions;
export type Theme = (typeof definitions)['light'];
export type Colors = Theme['colors'];

// TypeScript falla acá si a un tema le falta algún color.
const themes: Record<ThemeName, Theme> = definitions;

const ThemeContext = createContext<Theme>(themes.light);

export function ThemeProvider({ name = 'light', children }: { name?: ThemeName; children: ReactNode }) {
  return <ThemeContext.Provider value={themes[name]}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

/** `createStyles` debe estar definida fuera del componente. */
export function useThemedStyles<T>(createStyles: (colors: Colors) => T): T {
  const { colors } = useTheme();
  return useMemo(() => createStyles(colors), [createStyles, colors]);
}
