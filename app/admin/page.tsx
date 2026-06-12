export default function AdminPage() {
  return (
    <div className="max-w-5xl mx-auto p-5">
      <h1 className="text-3xl font-bold">
        Panel Administrador
      </h1>

      <div className="grid grid-cols-3 gap-4 mt-5">
        <button className="border p-4">
          Usuarios
        </button>

        <button className="border p-4">
          Partidos
        </button>

        <button className="border p-4">
          Resultados
        </button>
      </div>
    </div>
  );
}