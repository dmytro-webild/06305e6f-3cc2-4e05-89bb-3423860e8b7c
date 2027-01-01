"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import ProjectEnquiryModal from "@/components/contact/ProjectEnquiryModal";
import { EnquiryModalContext } from "@/components/contact/enquiryModalState";

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openEnquiry = useCallback(() => setOpen(true), []);
  const closeEnquiry = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openEnquiry, closeEnquiry }),
    [openEnquiry, closeEnquiry],
  );

  return (
    <EnquiryModalContext.Provider value={value}>
      {children}
      <ProjectEnquiryModal open={open} onClose={closeEnquiry} />
    </EnquiryModalContext.Provider>
  );
}
