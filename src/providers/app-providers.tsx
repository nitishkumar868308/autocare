"use client";

import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

import { ThemeProvider } from "./theme-provider";
import { DemoDataProvider } from "./demo-data-provider";

export function AppProviders({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <ThemeProvider>
            <DemoDataProvider>
                {children}

                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: "#222222",
                            color: "#ffffff",
                            border: "1px solid #393939",
                            borderRadius: "12px",
                            fontSize: "13px",
                        },
                    }}
                />
            </DemoDataProvider>
        </ThemeProvider>
    );
}