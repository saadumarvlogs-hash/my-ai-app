import {AGENCY_BRAND} from '../config/agencyConfig';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function BrandLogo({size = 'sm', showWordmark = true}: BrandLogoProps) {
  const frameSize =
    size === 'lg'
      ? 'h-14 w-[94px]'
      : size === 'md'
        ? 'h-11 w-[74px]'
        : 'h-9 w-[60px]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <span
        className={`${frameSize} relative inline-flex items-center justify-center overflow-hidden rounded-md bg-[#ECEFF3] ring-1 ring-[#C8D0DA]/35 shadow-sm shrink-0`}
      >
        <img
          src={AGENCY_BRAND.logoUrl}
          alt="SAAD ADWORKS official SA monogram logo"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain scale-110"
        />
      </span>
      {showWordmark && (
        <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0">
          SAAD <span className="text-[#087BFF]">ADWORKS</span>
        </span>
      )}
    </span>
  );
}
