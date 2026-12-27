/*! Services · Next.js page · Motionmart · Vow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put VowServices.tsx and vow-services.ts in components/vow/.
// VowServices starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import VowServices from '@/components/vow/VowServices';

export default function Page() {
  return (
    <main>
      <VowServices />
    </main>
  );
}
