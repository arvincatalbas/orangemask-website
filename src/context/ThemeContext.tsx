import React, {
    createContext,
    useCallback,
    useEffect,
    useState,
    useContext,
    type ReactNode,
} from "react";

export type Theme = "light" | "dark";

interface ThemeContextType { 
    theme: Theme;
    toggleTheme: (event?: React.MouseEvent<HTMLButtonElement>) => void;
    setTheme: (theme: Theme) => void;
}

interface ThemeProviderProps { 
    children: ReactNode;
}

const ThemeContext = createContext<ThemeContextType | undefined>(
    undefined
);

const STORAGE_KEY = 'orangemask-theme';

function getInitialTheme(): Theme { 
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark") { 
        return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
}

export function ThemeProvider({ children }: ThemeProviderProps) { 
    const [theme, setThemeState] = useState<Theme>(getInitialTheme);

    // Apply theme to the document
    const applyTheme = useCallback((newTheme: Theme) => {
        document.documentElement.setAttribute("data-theme", newTheme);
        document.documentElement.style.colorScheme = newTheme;

        localStorage.setItem(STORAGE_KEY, newTheme);
    }, []);

    useEffect(() => {
        applyTheme(theme);
    }, [theme, applyTheme]);

    // Change theme
    const setTheme = useCallback((newTheme: Theme) => {
        setThemeState(newTheme);
    }, []);

    // Circular reveal theme transition
    const toggleTheme = useCallback(
        (event?: React.MouseEvent<HTMLButtonElement>) => {
            const newTheme: Theme =
                theme === "dark" ? "light" : "dark";

            const updateTheme = () => {
                setThemeState(newTheme);
            };

            // Fallback for unsupported browsers
            if (!document.startViewTransition) {
                updateTheme();
                return;
            }

            // Get clicked button position
            const button = event?.currentTarget;
            const rect = button?.getBoundingClientRect();

            const x = rect
                ? rect.left + rect.width / 2
                : window.innerWidth / 2;

            const y = rect
                ? rect.top + rect.height / 2
                : window.innerHeight / 2;

            const root = document.documentElement;

            root.style.setProperty("--theme-x", `${x}px`);
            root.style.setProperty("--theme-y", `${y}px`);

            document.startViewTransition(updateTheme);
        },
        [theme]
    );

    const value: ThemeContextType = {
        theme,
        toggleTheme,
        setTheme,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

// Custom hook
export function useTheme(): ThemeContextType { 
    const context = useContext(ThemeContext);

    if (!context) { 
        throw new Error(
            "useTheme must be used inside ThemeProvider"
        );
    }

    return context;
}