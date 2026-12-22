import React from "react";
import { BrowserRouter } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import { AppLayout } from "./AppLayout";
import { ErrorBoundary } from "./ErrorBoundary";
import i18n from "./i18n";
import { AppRouter } from "./router/AppRouter";

export const App: React.FC = () => (
  <BrowserRouter>
    <I18nextProvider i18n={i18n}>
      <ErrorBoundary>
        <AppLayout>
          <AppRouter />
        </AppLayout>
      </ErrorBoundary>
    </I18nextProvider>
  </BrowserRouter>
);

export default App;
