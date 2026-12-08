import schoolLogo from "@/assets/logo.png";
import { OptimizedImage } from "@/components/ui/OptimizedImage";

interface BrandEmblemProps {
  sizeClass?: string;
}

export function BrandEmblem({
  sizeClass = "w-10 h-10 sm:w-16 sm:h-16",
}: BrandEmblemProps) {
  return (
    <div
      className={`${sizeClass} relative rounded-full bg-white p-0.5 sm:p-1 shadow-md ring-2 ring-emerald-brand-600/30 group-hover:ring-amber-brand-400 group-hover:scale-105 transition-all duration-200 flex items-center justify-center shrink-0 overflow-hidden`}
    >
      <OptimizedImage
        src={schoolLogo}
        alt="MACS School & College Logo"
        width={64}
        height={64}
        priority
        placeholder="blur"
        className="w-full h-full object-contain"
      />
    </div>
  );
}
