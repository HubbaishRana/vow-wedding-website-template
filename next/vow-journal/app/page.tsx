/*! Journal · Next.js page · Motionmart · Vow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put VowJournal.tsx and vow-journal.ts in components/vow/.
// VowJournal starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import VowJournal from '@/components/vow/VowJournal';

export default function Page() {
  return (
    <main>
      <VowJournal />
    </main>
  );
}
