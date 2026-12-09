export default function About() {
  return (
    <section id="nosotros" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="about-panel glass grid md:grid-cols-2 items-center">
          <div>
            <h2 className="section-title mb-6">Sobre Inyenio</h2>
            <p className="text-lg mb-6 leading-relaxed">
              Ayudamos a pymes que quieren dar sus primeros pasos con la IA o pasar de usarla de vez en cuando a incorporarla a su forma de trabajar.
            </p>
            <p className="text-lg leading-relaxed">
              Partimos de cómo trabaja tu equipo. Identificamos qué procesos se beneficiarían de la IA y qué datos y sistemas conviene proteger desde el principio.
            </p>
          </div>
          <div className="about-mark" aria-hidden="true">
            <img src="/inyenio-logo-transparent.png" alt="" width="162" height="154" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}
