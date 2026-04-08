export default function Projetos() {
  const projetos = [
    {
      nome: "Emagrecimento",
      descricao: "Treinos para perda de gordura",
    },
    {
      nome: "Hipertrofia",
      descricao: "Ganho de massa muscular",
    },
    {
      nome: "Treino Funcional",
      descricao: "Melhora da resistência e mobilidade",
    },
  ];

  return (
    <div>
      <h2>Meus Projetos</h2>

      {projetos.map((p, i) => (
        <div key={i}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
        </div>
      ))}
    </div>
  );
}
