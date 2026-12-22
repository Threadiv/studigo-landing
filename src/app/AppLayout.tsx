import React, { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { FloatingStudyBackdrop } from "../features/backdrop";
import { Footer, Header } from "../features/navigation";
import { WhatsAppModalProvider } from "../shared/context/WhatsAppModalContext";
import { useDocumentLang } from "../shared/hooks/useDocumentLang";
import { FloatingWhatsAppButton, WhatsAppModal } from "../shared/ui";

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { t } = useTranslation("common");
  const [waModalOpen, setWaModalOpen] = useState(false);
  useDocumentLang();

  const openModal = useCallback(() => setWaModalOpen(true), []);
  const closeModal = useCallback(() => setWaModalOpen(false), []);

  return (
    <WhatsAppModalProvider onOpen={openModal}>
      <div className="min-h-screen min-h-[100dvh] bg-gradient-to-br from-[#F5F7FF] via-[#FAFBFD] to-[#FFF7F0] text-foreground relative overflow-x-clip">
        <FloatingStudyBackdrop />
        <div className="relative z-10 min-h-screen min-h-[100dvh] flex flex-col frosted-scrim">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <FloatingWhatsAppButton
          label={t("a11y.whatsappFab")}
          onClick={openModal}
        />
        <WhatsAppModal open={waModalOpen} onClose={closeModal} />
      </div>
    </WhatsAppModalProvider>
  );
};
