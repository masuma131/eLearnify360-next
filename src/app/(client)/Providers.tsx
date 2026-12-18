"use client";

import { type FC, type ReactNode } from "react";
import { ThemeProvider } from "next-themes";

const Providers: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
};

export default Providers;
