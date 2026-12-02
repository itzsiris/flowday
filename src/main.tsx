import {
	QueryCache,
	QueryClient,
	QueryClientProvider,
} from "@tanstack/react-query";
import { StrictMode } from "react";
import { I18nProvider } from "react-aria-components";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const queryClient = new QueryClient({
	queryCache: new QueryCache({
		onError: (error) => console.error(error),
	}),
});

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<I18nProvider locale="en-CA">
			<QueryClientProvider client={queryClient}>
				<App />
			</QueryClientProvider>
		</I18nProvider>
	</StrictMode>,
);
