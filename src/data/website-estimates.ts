export const websiteStarts = {
  starter: 799,
  lite: 1700,
  full: 3300,
  store: 3500,
} as const;

type Package = keyof typeof websiteStarts;
type Scope = {
  pages: string;
  cms: string;
  language: string;
  store: boolean;
  booking: boolean;
};

export function estimateWebsite({ pages, cms, language, store, booking }: Scope): { packageId: Package | null; needsQuote: boolean } {
  if (store) {
    return { packageId: 'store', needsQuote: language !== 'single' || booking || pages !== 'one' || cms !== 'none' };
  }
  const packageId = cms === 'full' ? 'full' : cms === 'lite' ? 'lite' : pages === 'one' ? 'starter' : null;
  return { packageId, needsQuote: !packageId || pages !== 'one' || booking || language !== 'single' };
}
