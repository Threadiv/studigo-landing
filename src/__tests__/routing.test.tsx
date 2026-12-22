import { APP_ROUTES } from "../app/router/config";
import { AppRouter } from "../app/router/AppRouter";
import {
  installDomPolyfills,
  renderWithProviders,
} from "../testUtils/renderWithProviders";

beforeAll(() => {
  installDomPolyfills();
});

describe("application routing", () => {
  it("registers all 7 routes including legacy privacy aliases", () => {
    const allPaths = APP_ROUTES.flatMap((route) => route.paths);
    expect(allPaths).toEqual(
      expect.arrayContaining([
        "/",
        "/home",
        "/features",
        "/studio",
        "/institutions",
        "/pilot",
        "/contact",
        "/privacy-policy",
        "/privacy",
      ])
    );
  });

  it("renders lazy router shell without crashing on unknown path redirect", () => {
    const view = renderWithProviders(<AppRouter />, ["/does-not-exist"]);
    expect(view.container.innerHTML).not.toBe("");
    view.unmount();
  });
});
