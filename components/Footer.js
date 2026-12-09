import Logo from '@/components/Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo />
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Inyenio. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
