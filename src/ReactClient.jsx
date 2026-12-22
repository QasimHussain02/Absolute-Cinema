"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WatchlistProvider } from "@/context/WatchlistContext";
import Navbar from "@/components/layout/Navbar";
import React from "react";
import { usePathname } from "next/navigation";
const queryClient = new QueryClient();

const ReactClient = ({ children }) => {
  const pathname = usePathname();
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";

  return (
    <QueryClientProvider client={queryClient}>
      <WatchlistProvider>
        {!isAuthPage && <Navbar />}
        {children}
      </WatchlistProvider>
    </QueryClientProvider>
  );
};

export default ReactClient;
