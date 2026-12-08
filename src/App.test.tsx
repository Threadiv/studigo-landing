import ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { BrowserRouter } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import Router from "./router";
import routes from "./router/config";
import i18n from "./translation";

beforeAll(() => {
  if (!window.matchMedia) {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });
  }

  if (!("IntersectionObserver" in window)) {
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: class {
        observe() {
          return undefined;
        }
        unobserve() {
          return undefined;
        }
        disconnect() {
          return undefined;
        }
      },
    });
  }
});

test("renders landing page router without crashing", () => {
  const container = document.createElement("div");
  document.body.appendChild(container);

  act(() => {
    ReactDOM.render(
      <BrowserRouter>
        <I18nextProvider i18n={i18n}>
          <Router />
        </I18nextProvider>
      </BrowserRouter>,
      container
    );
  });

  expect(container.innerHTML).not.toBe("");

  act(() => {
    ReactDOM.unmountComponentAtNode(container);
  });
  container.remove();
});

test("defines expected public routes", () => {
  const paths = routes.flatMap((route) => route.path);
  expect(paths).toContain("/");
  expect(paths).toContain("/privacy-policy");
});
