/*! Weddings · Next.js page · Motionmart · Vow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put VowWeddings.tsx and vow-weddings.ts in components/vow/.
// VowWeddings starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import VowWeddings from '@/components/vow/VowWeddings';

export default function Page() {
  return (
    <main>
      <VowWeddings />
    </main>
  );
}
