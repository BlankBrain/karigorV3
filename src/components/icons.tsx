import Image from 'next/image'

// Full logo with text - for main website header
export const AcmeLogoIcon = (props: { className?: string; width?: number; height?: number }) => (
  <Image
    src="/logo_with_text.png"
    alt="Karigor AI Labs"
    width={props.width || 150}
    height={props.height || 40}
    className={props.className}
    priority
  />
)

// Icon only - for admin panel, favicon, and small spaces
export const KarigorIconOnly = (props: { className?: string; width?: number; height?: number }) => (
  <Image
    src="/logo-icon.png"
    alt="Karigor AI Labs"
    width={props.width || 40}
    height={props.height || 40}
    className={props.className}
    priority
  />
)
