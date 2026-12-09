export default function Services() {
  return (
    <section id="servicios" className="section" aria-labelledby="process-title">
      <div className="process-film max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="process-film-copy">
          <h2 id="process-title" className="section-title">Cómo te ayudamos</h2>
          <p>Del correo al presupuesto. Dos consultores de Inyenio visitan una pyme, escuchan a quienes preparan los presupuestos y acompañan al equipo hasta comprobar cómo funciona el nuevo proceso.</p>
          <p className="process-film-note">Caso ilustrativo · 36 s</p>
        </div>

        <div className="process-film-player glass">
          <video controls playsInline preload="none" poster="/proceso-inyenio.jpg" width={900} height={900} aria-label="Del correo al presupuesto: las cinco etapas del proceso de Inyenio">
            <source src="/proceso-inyenio.mp4" type="video/mp4" />
            <a href="/proceso-inyenio.mp4">Ver el vídeo del proceso</a>
          </video>
        </div>
      </div>
    </section>
  )
}
