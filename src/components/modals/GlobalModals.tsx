"use client";

import { AdmissionModal } from "./AdmissionModal";
import { ResultMarksheetModal } from "./ResultMarksheetModal";
import { InfoModal } from "./InfoModal";
import { GalleryLightboxModal } from "./GalleryLightboxModal";
import { DownloadCategoryModal } from "./DownloadCategoryModal";

export function GlobalModals() {
  return (
    <>
      <ResultMarksheetModal />
      <AdmissionModal />
      <InfoModal />
      <GalleryLightboxModal />
      <DownloadCategoryModal />
    </>
  );
}
