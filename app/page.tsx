import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">
        RoynerApp
      </h1>

      <div className="mt-8 flex gap-4">
        <Link href="/feed">Feed</Link>
        <Link href="/quiniela">Quiniela</Link>
        <Link href="/ranking">Ranking</Link>
      </div>
    </main>
  );
}