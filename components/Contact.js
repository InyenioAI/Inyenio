export default function Contact() {
  return (
    <section id="contacto" className="section contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-heading">
          <h2 className="section-title">Hablemos de tu empresa</h2>
          <p className="section-subtitle">
            Cuéntanos cómo trabaja tu equipo y qué te gustaría mejorar o proteger.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form
            action="https://formspree.io/f/tu-form-id"
            method="POST"
            className="contact-form glass grid md:grid-cols-2 gap-6"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Tu nombre
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Juan Pérez"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="juan@empresa.com"
              />
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Por ejemplo, qué tareas os quitan más tiempo o cómo usáis la IA."
              />
            </div>

            <div className="md:col-span-2 flex justify-end pt-4">
              <button
                type="submit"
                className="btn-primary"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
