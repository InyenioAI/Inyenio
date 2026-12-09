export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <h1>
          <span>Hacemos que la IA trabaje para ti de forma eficiente y segura.</span>{' '}
          <span className="hero-heading-second">Tú decides cómo y hasta dónde.</span>
        </h1>
        <p className="hero-description">
          <strong>Incorpora la IA a tu ritmo.</strong> Tanto si partes de cero como si ya la usas, te ayudamos a elegir qué procesos automatizar y qué información debe quedar protegida.
        </p>
        <div className="hero-actions">
          <a href="#contacto" className="btn-primary">Empecemos <span aria-hidden="true">↗</span></a>
          <a href="#servicios" className="btn-outline">Cómo te ayudamos</a>
        </div>
      </div>
    </section>
  )
}
