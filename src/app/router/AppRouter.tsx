import React, { Suspense, useEffect } from "react";
import { Redirect, Route, Switch, useLocation } from "react-router-dom";
import { APP_ROUTES } from "./config";

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-brand animate-spin" />
  </div>
);

export const AppRouter: React.FC = () => (
  <>
    <ScrollManager />
    <Suspense fallback={<RouteFallback />}>
      <Switch>
        {APP_ROUTES.map((route) => (
          <Route
            key={route.key}
            path={route.paths}
            exact={route.exact}
            component={route.component}
          />
        ))}
        <Redirect to="/" />
      </Switch>
    </Suspense>
  </>
);
