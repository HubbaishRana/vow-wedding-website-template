/*! Weddings · Tailwind CSS example · Motionmart · Vow pack · © 2026 Motionmart. MIT License. */
// Place and size it with utility classes; its own styles are scoped, so Tailwind's reset leaves it alone.
// The pack colours from vow.css work on your own markup too, so the rest of the page matches.
import VowWeddings from './VowWeddings';

export default function VowWeddingsExample() {
  return (
    <section className="w-full">
      <VowWeddings className="block w-full" />
      <p className="mx-auto mt-6 max-w-prose px-4 text-sm text-neutral-500">
        Same colour as the component: <span className="rounded-md bg-vow-accent px-2 py-0.5 text-vow-ink">Vow</span>
      </p>
    </section>
  );
}
