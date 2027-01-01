export type Listing = {
  name: string;
  /** Google Play */
  shortDescription: string;
  /** App Store */
  subtitle: string;
  keywords: string;
  description: string;
  privacyPolicyUrl: string;
  /** The text in the permission dialog. */
  cameraPermission: string;
  /** How the reviewer gets in. Never write the password here. */
  reviewNotes: string;
};

export const limits = { name: 30, shortDescription: 80, subtitle: 30, keywords: 100, description: 4000 } as const;

export type Finding = { rule: string; ok: boolean; why: string };

/** A few things that store reviewers check. The real reviews look at much more. */
export function reviewListing(listing: Listing): Finding[] {
  const fits = (Object.keys(limits) as (keyof typeof limits)[]).map((field) => {
    const length = listing[field].trim().length;
    return {
      rule: `${field} fits`,
      ok: length > 0 && length <= limits[field],
      why: `${length} of ${limits[field]} characters`,
    };
  });
  const everything = Object.values(listing).join(' ');
  return [
    ...fits,
    {
      rule: 'no placeholder text',
      ok: !/lorem ipsum|coming soon|\btodo\b|\btest app\b/i.test(everything),
      why: 'Stores reject lorem ipsum, TODO and "coming soon".',
    },
    {
      rule: 'privacy policy is a public link',
      ok: /^https:\/\/[^\s/]+\.[^\s/]+/.test(listing.privacyPolicyUrl) && !/login/i.test(listing.privacyPolicyUrl),
      why: 'It starts with https:// and opens without logging in.',
    },
    {
      rule: 'permission text says why',
      ok: /\bto\b/i.test(listing.cameraPermission) && listing.cameraPermission.trim().length >= 20,
      why: 'For example: "Used to photograph your receipts".',
    },
    {
      rule: 'reviewer can log in',
      ok: /demo account/i.test(listing.reviewNotes),
      why: 'The review notes name a demo account.',
    },
  ];
}
