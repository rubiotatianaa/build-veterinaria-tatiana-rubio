export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Columna 1 */}
        <div>
          <h3>VetCare+</h3>
          <p>📞 (555) 123-4567</p>
          <p>✉️ info@vetcareplus.com</p>
          <p>📍 Av. Principal 123, Ciudad</p>
        </div>

        {/* Columna 2 */}
        <div>
          <h4>Horarios de Atención</h4>
          <p>Lun - Vie: 8:00 - 20:00</p>
          <p>Sáb: 9:00 - 18:00</p>
          <p>Dom: 10:00 - 16:00</p>
        </div>

        {/* Columna 3 */}
        <div>
          <h4>Enlaces</h4>
          <p>Servicios</p>
          <p>Emergencias</p>
          <p>Agendar Cita</p>
          <p>Sobre Nosotros</p>
        </div>

        {/* Columna 4 */}
        <div>
          <h4>Síguenos</h4>
          <div className="social-icons">
            <span>📸</span>
            <span>📘</span>
            <span>💼</span>
          </div>
          <p>Comparte momentos especiales con tus mascotas</p>
        </div>
      </div>

      {/* Parte inferior */}
      <div className="footer-bottom">
        <p>© 2025 VetCare+. Todos los derechos reservados.</p>
        <div className="footer-links">
          <a href="#">Política de Privacidad</a>
          <a href="#">Términos de Servicio</a>
        </div>
      </div>
    </footer>
  );
}


