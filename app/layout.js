import './globals.css'
import Script from 'next/script'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/inyenio-logo-transparent.png" />
        <meta name="description" content="Ayudamos a pymes a incorporar la inteligencia artificial en su trabajo diario y a proteger sus datos y operaciones." />
        <meta name="theme-color" content="#0c192c" />
        <title>Inyenio | IA y ciberseguridad para pymes</title>
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <Script src="/process-carousel.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
