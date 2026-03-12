import { useEffect, useState } from "react";

const THEME_KEY = "theme";
const DARK = "dark";
const LIGHT = "light";

export function useTheme() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem(THEME_KEY) || LIGHT;
    });

    useEffect(() => {
        const root = document.documentElement;

        if (theme === DARK) {
            root.classList.add(DARK);
            root.classList.remove(LIGHT);
        } else {
            root.classList.add(LIGHT);
            root.classList.remove(DARK);
        }

        localStorage.setItem(THEME_KEY, theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === DARK ? LIGHT : DARK));
    };

    return {
        theme,
        isDark: theme === DARK,
        toggleTheme,
    };
}
