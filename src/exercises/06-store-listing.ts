/**
 * EXERCISE 6: A store listing (Lesson 6)
 * A reviewer would reject this listing. Rewrite it for your own app, or keep
 * Tipid Notes: an app that saves your expenses and photos of your receipts.
 * The preview shows what is still wrong.
 * Check your work in the terminal: npm run check -- 06
 */
import type { Listing } from '@/lib/listing';

export const listing: Listing = {
  // At most 30 characters
  name: 'Tipid Notes: The Best Expense Tracker For Students',
  // At most 80 characters
  shortDescription:
    'Tipid Notes is an application that lets any student write down everything they spend each day',
  // At most 30 characters
  subtitle: 'Write down everything that you spend',
  // At most 100 characters, with commas
  keywords: '',
  // At most 4000 characters
  description: 'Lorem ipsum dolor sit amet. Charts are coming soon.',
  // Anyone must be able to open it
  privacyPolicyUrl: 'tipidnotes.example/login',
  // Say why
  cameraPermission: 'Camera needed',
  // How does the reviewer log in? Name a demo account, but never write its password in code.
  reviewNotes: '',
};
