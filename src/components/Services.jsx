import Card from "./Card";

export default function Services() {
  return (
    <section className="servicios" id="servicios">
      <div className="servicios-header">
        <h2>Nuestros Servicios</h2>
        <p>
          <span>Ofrecemos una amplia gama de servicios veterinarios para garantizar el bienestar y</span>
          la salud óptima de tus mascotas.
        </p>
      </div>

      <div className="servicios-grid">
        <Card
          icon="🩺"
          titulo="Consulta General"
          descripcion="Exámenes médicos completos y diagnósticos precisos para la salud de tu mascota."
        />
        <Card
          icon="🖤"
          titulo="Cirugías"
          descripcion="Procedimientos quirúrgicos seguros con tecnología moderna y cuidado post-operatorio."
        />
        <Card
          icon="🛡️"
          titulo="Vacunación"
          descripcion="Programas de vacunación completos para prevenir enfermedades y mantener la salud."
        />
        <Card
          icon="✂️"
          titulo="Estética"
          descripcion="Servicios de grooming, corte de uñas y cuidado estético para tu mascota."
        />
      </div>
    </section>
  );
}
