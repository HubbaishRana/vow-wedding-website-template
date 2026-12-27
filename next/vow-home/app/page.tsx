/*! Home · Next.js page · Motionmart · Vow pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put VowHome.tsx and vow-home.ts in components/vow/.
// VowHome starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import VowHome from '@/components/vow/VowHome';

export default function Page() {
  return (
    <main>
      <VowHome />
    </main>
  );
}
