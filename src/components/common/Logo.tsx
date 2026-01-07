interface LogoProps {
  variant?: 'full' | 'icon';
  className?: string;
}

export default function Logo({ variant = 'full', className = '' }: LogoProps) {
  const src = variant === 'full'
    ? '/assets/kuro_logo.png'
    : '/assets/kuro_rebranding_icon_full_clr_online.png';

  return (
    <img
      src={src}
      alt="Kuro Performance"
      className={className}
    />
  );
}
