import { ArrowRight, PawPrint, X } from 'lucide-react';
import { PAWWELL_DATA } from '../data/pawwellData';

interface TopPromoBarProps {
  visible: boolean;
  onDismiss: () => void;
  onActionClick: () => void;
}

export function TopPromoBar({
  visible,
  onDismiss,
  onActionClick,
}: TopPromoBarProps) {
  if (!visible) return null;

  return (
    <div className="relative z-50 bg-[#073F2D] px-4 py-2 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 pr-8 text-xs sm:text-[13px]">
        <PawPrint className="hidden h-3.5 w-3.5 shrink-0 text-[#E7E8E3]/80 sm:block" aria-hidden="true" />
        <span className="font-medium text-white/95 truncate">
          {PAWWELL_DATA.promoBar.text}
        </span>
        <button
          type="button"
          onClick={onActionClick}
          className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#073F2D] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F8F7F3]"
        >
          <span>{PAWWELL_DATA.promoBar.ctaLabel}</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Close top announcement bar"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
