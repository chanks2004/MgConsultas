import Link from 'next/link'

interface LogoProps {
  variant?: 'default' | 'white' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
  className?: string
  href?: string
}

export default function Logo({ 
  variant = 'default', 
  size = 'md', 
  showTagline = true,
  className = '',
  href = '/'
}: LogoProps) {
  const sizeClasses = {
    sm: {
      mg: 'text-3xl',
      consultas: 'text-sm',
      tagline: 'text-xs'
    },
    md: {
      mg: 'text-4xl md:text-5xl',
      consultas: 'text-base md:text-lg',
      tagline: 'text-xs md:text-sm'
    },
    lg: {
      mg: 'text-5xl md:text-6xl lg:text-7xl',
      consultas: 'text-xl md:text-2xl',
      tagline: 'text-sm md:text-base'
    }
  }

  const currentSize = sizeClasses[size]

  // Colores según la variante
  const colorClass = variant === 'white' 
    ? 'text-white' 
    : variant === 'dark'
    ? 'text-gray-900'
    : 'text-primary-600' // Rojo brillante para default

  const logoContent = (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex flex-col items-center">
        <span className={`${currentSize.mg} font-bold ${colorClass} leading-tight`}>
          MG
        </span>
        <span className={`${currentSize.consultas} font-bold ${colorClass} leading-tight mt-1`}>
          CONSULTAS
        </span>
      </div>
      {showTagline && (
        <span className={`${currentSize.tagline} font-normal ${colorClass} mt-2`}>
          Asesoría Contable y Fiscal
        </span>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {logoContent}
      </Link>
    )
  }

  return logoContent
}
