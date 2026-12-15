import type { ElementType, ReactNode } from 'react'
import { useReveal } from '../lib/useReveal'

/** bare: only mark the element visible (for `stagger` lists), without the default fade. */
export default function Reveal({ as: Tag = 'div', className = '', children, id, bare = false, ...rest }: { as?: ElementType; className?: string; children: ReactNode; id?: string; bare?: boolean; [aria: `aria-${string}`]: string | undefined }) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref} id={id} className={`${bare ? '' : 'reveal '}${className}`} {...rest}>
      {children}
    </Tag>
  )
}
