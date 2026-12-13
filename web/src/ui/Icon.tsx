import { iconPaths, type IconName } from './icons.generated'

export type { IconName }

/**
 * Shared stroke icon from the cross-platform catalog in
 * `contracts/icons/icons.json`.
 *
 * The generated paths use the same 24 px grid on web, Android, and desktop, so
 * navigation and actions stay visually identical. Color follows `currentColor`
 * and the stroke weight matches the generated Compose and Slint icons.
 */
export function Icon({
  name,
  size = 18,
  className,
}: {
  name: IconName
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {iconPaths[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  )
}
