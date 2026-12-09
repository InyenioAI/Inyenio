const stages = [
  {
    image: "visita",
    stage: "Primera visita",
    title: "Conocemos al cliente",
    body: "Dos consultores de Inyenio visitan la empresa y se reúnen con su propietario.",
    alt: "Los consultores saludan al propietario en la recepción.",
  },
  {
    image: "auditoria",
    stage: "Auditoría",
    title: "Escuchamos al equipo",
    body: "Volvemos para hablar con los trabajadores y ver cómo usan la IA y cómo preparan los presupuestos.",
    alt: "Los consultores toman notas mientras dos trabajadores les enseñan su proceso.",
  },
  {
    image: "propuesta",
    stage: "Propuesta",
    title: "Diseñamos el nuevo flujo",
    body: "Definimos qué automatizar, qué datos proteger y qué tiempo podría recuperar el equipo.",
    alt: "Los dos consultores revisan un diagrama frente a una pizarra.",
  },
  {
    image: "aprobacion",
    stage: "Visto bueno",
    title: "Acordamos el plan",
    body: "El propietario aprueba el alcance y quién revisará cada presupuesto.",
    alt: "El propietario aprueba la propuesta junto a los consultores.",
  },
  {
    image: "implementacion",
    stage: "Implementación",
    title: "Lo ponemos en marcha",
    body: "La IA prepara el borrador con los datos necesarios y una persona lo aprueba.",
    alt: "Los consultores acompañan a los trabajadores en sus puestos.",
  },
  {
    image: "comparativa",
    stage: "Benchmark",
    title: "Comparamos el resultado",
    body: "Contrastamos tiempo, calidad y protección de datos con el proceso anterior.",
    alt: "El equipo compara dos presupuestos sobre la mesa.",
  },
  {
    image: "seguimiento",
    stage: "Monitorización",
    title: "El proyecto sigue creciendo",
    body: "Si el flujo cumple los objetivos, ajustamos lo que haga falta y valoramos ampliar la automatización.",
    alt: "Los consultores, el propietario y los trabajadores revisan la evolución del proyecto.",
  },
]

export default function Services() {
  return (
    <section className="section" id="servicios" aria-labelledby="process-title">
      <div className="process-layout max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="process-copy">
          <h2 id="process-title" className="section-title">Cómo te ayudamos</h2>
          <p>Del correo al presupuesto. Acompaña a una pyme desde la primera visita de Inyenio hasta la revisión de los resultados.</p>
          <p className="process-note">Caso ilustrativo · 7 etapas</p>
        </div>
        <div className="process-carousel glass" data-process-carousel="" role="region" aria-label="Del correo al presupuesto">
          <div className="process-track" id="process-slides" data-process-track="" tabIndex={0} aria-label="Etapas del caso práctico">
            {stages.map(({image, stage, title, body, alt}) => (
              <article className="process-slide" key={image}>
                <img src={'/proceso/' + image + '.webp'} alt={alt} width={600} height={600} loading="lazy" decoding="async" />
                <div className="process-caption">
                  <p className="process-stage">{stage}</p>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="process-controls" data-process-controls="" hidden>
            <button type="button" className="process-arrow" data-process-prev="" aria-controls="process-slides" aria-label="Etapa anterior" />
            <button type="button" className="process-arrow" data-process-next="" aria-controls="process-slides" aria-label="Etapa siguiente" />
          </div>
        </div>
      </div>
    </section>
  )
}
