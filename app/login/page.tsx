export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form className="w-96 p-6 border rounded-lg">
        <h1 className="text-2xl font-bold mb-4">Iniciar Sesión</h1>

        <input
          type="email"
          placeholder="Correo"
          className="w-full p-2 border rounded mb-3"
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-2 border rounded mb-3"
        />

        <button
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}