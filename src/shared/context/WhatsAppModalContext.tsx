import React, { createContext, useContext } from "react";

interface WhatsAppModalContextValue {
  openModal: () => void;
}

const WhatsAppModalContext = createContext<WhatsAppModalContextValue>({
  openModal: () => undefined,
});

export const WhatsAppModalProvider: React.FC<{
  onOpen: () => void;
  children: React.ReactNode;
}> = ({ onOpen, children }) => (
  <WhatsAppModalContext.Provider value={{ openModal: onOpen }}>
    {children}
  </WhatsAppModalContext.Provider>
);

export function useWhatsAppModal(): WhatsAppModalContextValue {
  return useContext(WhatsAppModalContext);
}
