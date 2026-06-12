export default function RankingPage() {
  return (
    <div className="max-w-4xl mx-auto p-5">
      <h1 className="text-3xl font-bold">
        Ranking General
      </h1>

      <table className="w-full mt-5 border">
        <thead>
          <tr>
            <th>#</th>
            <th>Usuario</th>
            <th>Puntos</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>Royner</td>
            <td>15</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}