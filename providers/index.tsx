"use client";

// import { SessionProvider } from "next-auth/react";
import React from "react";
import NextTopLoader from "nextjs-toploader";
import { useTheme } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "./theme.provider";
import QueryProvider from "./query.provider";
import { SessionProvider } from "next-auth/react";

const TopLoader = () => {
  const { resolvedTheme } = useTheme();
  return (
    <NextTopLoader
      showSpinner={false}
      color={resolvedTheme === "dark" ? "white" : "black"}
    />
  );
};

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
        enableColorScheme
        storageKey="admin-theme"
      >
        <QueryProvider>
          <TopLoader />
          <Toaster />
          {children}
        </QueryProvider>
      </ThemeProvider>
    </SessionProvider>
  );
};

export default Providers;
