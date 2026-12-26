// A preview must never inherit a production-wide opt-in.
export function canIndex(context: string | undefined, override: string | undefined) {
  if (context) return context === 'production' && override !== 'false';
  return override === 'true';
}

export const indexable = canIndex(process.env.CONTEXT, process.env.NEXT_PUBLIC_SITE_LIVE);
