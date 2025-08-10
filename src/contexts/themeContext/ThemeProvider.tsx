import {type ReactNode, useEffect, useState} from "react";
import {ThemeContext} from "./ThemeContext.tsx";


export const ThemeProvider = ({children}: { children: ReactNode }) => {
    const [theme, setTheme] = useState<string>("light");

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = (): void => {
        setTheme(theme === "light" ? "dark" : "light");
    }

    return <ThemeContext.Provider value={{theme, toggleTheme}}>{children}</ThemeContext.Provider>
}