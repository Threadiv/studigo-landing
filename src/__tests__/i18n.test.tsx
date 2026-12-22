import { act } from "react-dom/test-utils";
import i18n, { RESOURCES } from "../app/i18n";
import { Header } from "../features/navigation";
import { useDocumentLang } from "../shared/hooks/useDocumentLang";
import {
  installDomPolyfills,
  renderWithProviders,
} from "../testUtils/renderWithProviders";

function collectShapeKeys(obj: unknown, prefix = ""): string[] {
  if (Array.isArray(obj)) {
    return [`${prefix}[len=${obj.length}]`];
  }
  if (obj && typeof obj === "object") {
    return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
      collectShapeKeys(v, prefix ? `${prefix}.${k}` : k)
    );
  }
  return [prefix];
}

const LangProbe = () => {
  useDocumentLang();
  return <Header />;
};

beforeAll(() => {
  installDomPolyfills();
});

beforeEach(() => {
  act(() => {
    i18n.changeLanguage("bn");
  });
});

describe("bilingual localization", () => {
  it("defaults to Bangla (bn) and maintains exact key parity with English (en)", () => {
    expect(i18n.language).toBe("bn");

    (["common", "home", "pages", "pilot"] as const).forEach((ns) => {
      const bnKeys = collectShapeKeys(RESOURCES.bn[ns]).sort();
      const enKeys = collectShapeKeys(RESOURCES.en[ns]).sort();
      expect(enKeys).toEqual(bnKeys);
    });
  });

  it("toggles between Bangla and English and syncs document.documentElement.lang", () => {
    const view = renderWithProviders(<LangProbe />);
    expect(document.documentElement.lang).toBe("bn");
    expect(view.container.textContent).toContain("ফিচারসমূহ");

    const buttons = Array.from(view.container.querySelectorAll("button"));
    const enBtn = buttons.find((b) => b.textContent?.trim() === "EN");
    expect(enBtn).toBeDefined();

    act(() => {
      enBtn?.click();
    });

    expect(i18n.language).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(view.container.textContent).toContain("Features");

    const bnBtn = Array.from(view.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "বাংলা"
    );
    act(() => {
      bnBtn?.click();
    });
    expect(document.documentElement.lang).toBe("bn");

    view.unmount();
  });
});
