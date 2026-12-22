import React from "react";
import { act } from "react-dom/test-utils";
import i18n from "../app/i18n";
import ContactPage from "../pages/contact/ContactPage";
import PilotPage from "../pages/pilot/PilotPage";
import PrivacyPolicyPage from "../pages/privacy/PrivacyPolicyPage";
import { WhatsAppModal } from "../shared/ui/WhatsAppModal";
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

async function flushPromises(): Promise<void> {
  await act(async () => {
    await Promise.resolve();
  });
}

describe("forms, shadcn dialog modal, and privacy page", () => {
  it("submits the 30-day pilot form and renders STG-PILOT ref ID + WhatsApp link", async () => {
    const view = renderWithProviders(<PilotPage />, ["/pilot?type=Madrasa"]);

    const typeTrigger = view.container.querySelector("#pilot-inst-type");
    expect(typeTrigger?.textContent).toContain("Madrasa");

    act(() => {
      setInputValue(
        view.container.querySelector("#pilot-inst-name") as HTMLInputElement,
        "Darul Uloom Test"
      );
      setInputValue(
        view.container.querySelector("#pilot-area") as HTMLInputElement,
        "Mirpur, Dhaka"
      );
      setInputValue(
        view.container.querySelector("#pilot-contact-name") as HTMLInputElement,
        "Hafez Karim"
      );
      setInputValue(
        view.container.querySelector("#pilot-phone") as HTMLInputElement,
        "01711223344"
      );
    });

    const form = view.container.querySelector("form") as HTMLFormElement;
    act(() => {
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
    await flushPromises();

    expect(view.container.textContent).toMatch(/STG-PILOT-\d{4}/);
    const waAnchor = view.container.querySelector(
      'a[href^="https://wa.me/8801570283915"]'
    );
    expect(waAnchor).not.toBeNull();

    view.unmount();
  });

  it("submits the contact inquiry form and displays confirmation message", async () => {
    const view = renderWithProviders(<ContactPage />, ["/contact"]);

    act(() => {
      setInputValue(
        view.container.querySelector('input[aria-label="Name"]') as HTMLInputElement,
        "Karim"
      );
      setInputValue(
        view.container.querySelector('input[aria-label="Email"]') as HTMLInputElement,
        "karim@example.com"
      );
      setInputValue(
        view.container.querySelector(
          'textarea[aria-label="Message"]'
        ) as HTMLTextAreaElement,
        "Interested in Studigo pilot"
      );
    });

    const form = view.container.querySelector("form") as HTMLFormElement;
    act(() => {
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
    await flushPromises();

    expect(view.container.textContent).toContain("Your message has been received");
    view.unmount();
  });

  it("opens shadcn Dialog WhatsApp modal and generates official link", () => {
    const onClose = jest.fn();
    const view = renderWithProviders(<WhatsAppModal open onClose={onClose} />);

    const dialog = document.body.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();

    const anchor = document.body.querySelector(
      'a[href^="https://wa.me/8801570283915"]'
    );
    expect(anchor).not.toBeNull();

    view.unmount();
  });

  it("renders official Privacy Policy with matching TOC section anchors", () => {
    const view = renderWithProviders(<PrivacyPolicyPage />, ["/privacy-policy"]);
    ["pp-1", "pp-2", "pp-3", "pp-4", "pp-5", "pp-6", "pp-7", "pp-8", "pp-contact"].forEach(
      (id) => {
        expect(view.container.querySelector(`#${id}`)).not.toBeNull();
      }
    );
    view.unmount();
  });
});
