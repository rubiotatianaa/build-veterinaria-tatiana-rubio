export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-img">
        <img
          src="https://images.unsplash.com/photo-1719464454959-9cf304ef4774?ixlib=rb-4.1.0&q=80&w=1080"
          alt="Clínica veterinaria con mascotas"
        />
      </div>
      <div className="hero-text">
        <h1>Cuidado Integral para tus Mascotas</h1>
        <p>
          <span>En VetCare+ brindamos atención veterinaria de calidad con más de 15 años de</span>
          <span>experiencia. Tu mascota merece el mejor cuidado médico en un ambiente cálido y</span>
          profesional.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Agendar Cita</button>
          <button className="btn-secondary">Emergencias 24/7</button>
        </div>
      </div>
    </section>
  );
}

