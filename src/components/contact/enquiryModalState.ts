import { createContext, useContext } from "react";

export type EnquiryModalContextValue = {
  openEnquiry: () => void;
  closeEnquiry: () => void;
};

export const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function useEnquiryModal(): EnquiryModalContextValue | null {
  return useContext(EnquiryModalContext);
}
