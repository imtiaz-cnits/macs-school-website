"use client";

import { AdmissionModal } from "./AdmissionModal";
import { LoginModal } from "./LoginModal";
import { ResultMarksheetModal } from "./ResultMarksheetModal";
import { InfoModal } from "./InfoModal";
import { GalleryLightboxModal } from "./GalleryLightboxModal";
import { DownloadCategoryModal } from "./DownloadCategoryModal";

export function GlobalModals() {
  return (
    <>
      <ResultMarksheetModal />
      <AdmissionModal />
      <LoginModal />
      <InfoModal />
      <GalleryLightboxModal />
      <DownloadCategoryModal />
    </>
  );
}
