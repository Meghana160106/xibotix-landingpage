interface BlurCircleProps {
  className?: string
  blur?: 'sm' | 'md' | 'lg' | 'xl'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'blue' | 'cyan' | 'indigo'
  opacity?: number
}

export function BlurCircle({
  className = '',
  blur = 'lg',
  size = 'lg',
  color = 'blue',
  opacity = 0.15,
}: BlurCircleProps) {
  const sizeMap = {
    sm: 'w-32 h-32',
    md: 'w-64 h-64',
    lg: 'w-96 h-96',
    xl: 'w-[600px] h-[600px]',
  }

  const blurMap = {
    sm: 'blur-2xl',
    md: 'blur-3xl',
    lg: 'blur-[120px]',
    xl: 'blur-[160px]',
  }

  const colorMap = {
    blue: `bg-cyan-500`,
    cyan: `bg-cyan-400`,
    indigo: `bg-indigo-500`,
  }

  return (
    <div
      className={`
        absolute rounded-full pointer-events-none
        ${sizeMap[size]} ${blurMap[blur]} ${colorMap[color]}
        ${className}
      `}
      style={{ opacity }}
    />
  )
}
