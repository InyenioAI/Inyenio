import Link from 'next/link'

export default function Logo({ className = '', href = '/' }) {
  return (
    <Link href={href} className={`flex items-center gap-2 ${className}`}>
      <img
        src="/inyenio-logo-transparent.png"
        alt=""
        width={46}
        height={44}
        className="h-11 w-auto object-contain"
      />
      <span className="text-xl font-bold tracking-tight">Inyenio</span>
    </Link>
  )
}
