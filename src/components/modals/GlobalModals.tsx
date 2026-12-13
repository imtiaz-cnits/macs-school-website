"use client";

import { AdmissionModal } from "./AdmissionModal";
import { InfoModal } from "./InfoModal";
import { GalleryLightboxModal } from "./GalleryLightboxModal";
import { DownloadCategoryModal } from "./DownloadCategoryModal";

export function GlobalModals() {
  return (
    <>
      <AdmissionModal />
      <InfoModal />
      <GalleryLightboxModal />
      <DownloadCategoryModal />
    </>
  );
}
