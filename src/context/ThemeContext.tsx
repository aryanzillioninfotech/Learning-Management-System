import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";

interface ThemeContextProps {
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps>({ toggleTheme: () => { } });

export const useThemeContext = () => useContext(ThemeContext);


export const CustomThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<"light" | "dark">("light");
  useEffect(() => {
    document.body.setAttribute('data-theme', mode === 'dark' ? 'dark' : 'light');
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
        shape: { borderRadius: 12 },
      }),
    [mode]
  );

  const toggleTheme = () => setMode((p) => (p === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ toggleTheme }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};
