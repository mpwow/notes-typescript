import {createContext} from "react";

type ThemeContextType = {
    theme: string;
    toggleTheme: () => void;
}

const defaultThemeContext = {
    theme: 'light',
    toggleTheme: () => {
    }
}

export const ThemeContext = createContext<ThemeContextType>(defaultThemeContext);