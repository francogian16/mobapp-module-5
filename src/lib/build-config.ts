import type { Finding } from './listing';

export type AppJson = { expo: { name: string; slug: string; version: string; android?: { package?: string } } };
type Profile = {
  distribution?: string;
  environment?: string;
  android?: { buildType?: string };
};
export type EasJson = { build: Record<string, Profile | undefined> };

/** Explains what is wrong with a package name, or gives undefined when it is fine. */
export function packageProblem(name: string | undefined) {
  if (!name) return 'Write a package name.';
  const parts = name.split('.');
  if (parts.length < 2) return 'Use at least two parts with a dot between them.';
  if (!parts.every((part) => /^[a-zA-Z]\w*$/.test(part)))
    return 'Each part starts with a letter and has only letters, numbers and _.';
  if (name !== name.toLowerCase()) return 'Android allows capitals, but lowercase is safer. You cannot change it later.';
  if (/^com\.(example|yoursurname|yourname|anonymous)\b/.test(name)) return 'This is a sample name. Use your own.';
  return undefined;
}

/** What EAS gives you for an Android build with this profile. */
export const fileFor = (profile: Profile | undefined) => (profile?.android?.buildType === 'apk' ? '.apk' : '.aab');

export function reviewBuild(app: AppJson, eas: EasJson): Finding[] {
  const { preview, production } = eas.build;
  const problem = packageProblem(app.expo.android?.package);
  return [
    { rule: 'android.package is yours', ok: !problem, why: problem ?? 'Nobody can change it after you publish.' },
    {
      rule: 'version has three numbers',
      ok: /^\d+\.\d+\.\d+$/.test(app.expo.version),
      why: 'For example 1.0.0. Users see it.',
    },
    { rule: 'preview gives an APK', ok: !!preview && fileFor(preview) === '.apk', why: 'Phones can install an .apk.' },
    { rule: 'preview is shared by link', ok: preview?.distribution === 'internal', why: 'distribution is internal.' },
    {
      rule: 'preview loads the preview variables',
      ok: preview?.environment === 'preview',
      why: 'environment is preview. Without it, your .env values are missing.',
    },
    { rule: 'production gives an AAB', ok: !!production && fileFor(production) === '.aab', why: 'Google Play needs an .aab.' },
  ];
}
