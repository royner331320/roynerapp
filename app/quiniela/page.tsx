export default function QuinielaPage() {
  return (
    <div className="max-w-4xl mx-auto p-5">
      <h1 className="text-3xl font-bold">
        Quiniela Mundial 2026
      </h1>

      <div className="mt-5 border p-4 rounded">
        <h2>
          Argentina vs España
        </h2>

        <div className="flex gap-2 mt-3">
          <input
            type="number"
            className="border p-2 w-20"
          />

          <input
            type="number"
            className="border p-2 w-20"
          />
        </div>
      </div>
    </div>
  );
}