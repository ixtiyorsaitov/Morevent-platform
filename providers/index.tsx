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
  return (
    <NextTopLoader
      showSpinner={false}
      color="#f43f5e" // rose-500
    />
  );
};

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
        disableTransitionOnChange
        enableColorScheme
        storageKey="theme"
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
