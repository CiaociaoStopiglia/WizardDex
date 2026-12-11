'use client'

import Link from "next/link";

export default function page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2x1 font-bold">2TDS1</h1>
      <h2 className="text-lg">Desenvolvimento de sistemas web</h2>
      <h3 className="text-base">Front-End II</h3>
      <h4 className="text-sm">J. Stopiglia</h4>

      <Link
        href="/pac"
        className="bg-red-300 px-4 py-2 text-white hover:bg-red-400 rounded-xl animate-spin"
      >
        Funcionar vambora
      </Link>
    </main>
  );
}