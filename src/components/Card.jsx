export default function Card({ icon, titulo, descripcion }) {
  return (
    <div className="card">
      <div className="icon">{icon}</div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
    </div>
  );
}


