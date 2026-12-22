import { act } from "react-dom/test-utils";
import i18n from "../app/i18n";
import { StudigoPhone } from "../features/phone-simulator";
import {
  installDomPolyfills,
  renderWithProviders,
  setInputValue,
} from "../testUtils/renderWithProviders";

beforeAll(() => {
  installDomPolyfills();
});

beforeEach(() => {
  act(() => {
    i18n.changeLanguage("en");
  });
});

function clickButtonByText(container: HTMLElement, text: string): void {
  const button = Array.from(container.querySelectorAll("button")).find((btn) =>
    btn.textContent?.includes(text)
  );
  if (!button) {
    throw new Error(`Button containing "${text}" not found`);
  }
  act(() => {
    button.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    button.click();
  });
}

describe("StudigoPhone interactive simulator", () => {
  it("completes Teacher Class 9-A live roll call from 50% to 100%", () => {
    const view = renderWithProviders(<StudigoPhone />);

    clickButtonByText(view.container, "Attendance");
    expect(view.container.textContent).toContain("50%");

    const attendBtn = Array.from(view.container.querySelectorAll("button")).find(
      (btn) => btn.textContent?.trim() === "Attendance"
    );
    expect(attendBtn).toBeDefined();
    act(() => {
      attendBtn?.click();
    });

    expect(view.container.textContent).toContain("Class 9-A (Meghna)");
    clickButtonByText(view.container, "Submit Attendance");
    expect(view.container.textContent).toContain("100%");

    view.unmount();
  });

  it("handles Student fee payment, breakdown toggle, and Font Scale slider", () => {
    const view = renderWithProviders(<StudigoPhone />);

    clickButtonByText(view.container, "Student & Guardian");
    clickButtonByText(view.container, "Fees");
    expect(view.container.textContent).toContain("BDT 4,500");

    clickButtonByText(view.container, "View Breakdown");
    expect(view.container.textContent).toContain("Monthly Tuition");

    clickButtonByText(view.container, "Pay Minimum Fee");
    expect(view.container.textContent).toContain("Receipt #STG-9921 Confirmed");
    expect(view.container.textContent).toContain("BDT 0");

    clickButtonByText(view.container, "Profile");
    const slider = view.container.querySelector(
      "#guardian-font-scale"
    ) as HTMLInputElement;
    expect(slider).not.toBeNull();
    act(() => {
      setInputValue(slider, "2");
    });
    expect(view.container.textContent).toContain("Large");

    view.unmount();
  });

  it("switches Admin institution modes and broadcasts notice", () => {
    const view = renderWithProviders(<StudigoPhone />);

    clickButtonByText(view.container, "Admin Portal");
    expect(view.container.textContent).toContain("95.4%");

    clickButtonByText(view.container, "Madrasa");
    expect(view.container.textContent).toContain("97.2%");

    clickButtonByText(view.container, "Broadcast Campus Notice");
    expect(view.container.textContent).toContain(
      "Broadcast notice sent to all guardians."
    );

    view.unmount();
  });
});
