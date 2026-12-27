/*! Enquire · Next.js page · Motionmart · Vow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put VowEnquire.tsx and vow-enquire.ts in components/vow/.
// VowEnquire starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import VowEnquire from '@/components/vow/VowEnquire';

export default function Page() {
  return (
    <main>
      <VowEnquire />
    </main>
  );
}
