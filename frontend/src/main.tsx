import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import StoreProvider from "./app/providers/StoreProvider.tsx";
import AuthInitializer from "./app/providers/AuthInitializer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SocketInitializer from "./app/providers/SocketInitializer.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StoreProvider>
      <QueryClientProvider client={queryClient}>
        <AuthInitializer>
          <SocketInitializer>
            <App />
          </SocketInitializer>
        </AuthInitializer>
      </QueryClientProvider>
    </StoreProvider>
  </StrictMode>,
);
