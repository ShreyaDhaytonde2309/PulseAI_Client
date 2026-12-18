"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toast } from "@heroui/react";
import { useState } from "react";

export default function Providers({
    children,
} : {
    children: React.ReactNode;
}) {
    const [queryClient] = useState(() => new QueryClient());
    return(
    <QueryClientProvider client={queryClient}>
        {children}
        <Toast.Provider placement="top end" className="!top-20" />
    </QueryClientProvider>
    );
}