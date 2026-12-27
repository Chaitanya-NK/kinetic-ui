import * as React from "react";

export type IconProps = Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
  /** Width and height in px. Default 24. */
  size?: number | string;
  /** Stroke width. Default 2. */
  strokeWidth?: number | string;
  /** Accessible label. Without one the icon is hidden from screen readers. */
  title?: string;
};

export type IconComponent = React.ForwardRefExoticComponent<
  IconProps & React.RefAttributes<SVGSVGElement>
>;

/** A badge drawn over a base icon, with a circle cut out of the base behind it. */
export type IconBadge = { d: string; cx: number; cy: number; r: number };

/** Render one 24×24 path (plus an optional badge) as an icon. Shared by every icon component and <Icon name>. */
export function renderIcon(
  d: string,
  { size = 24, strokeWidth = 2, title, color = "currentColor", ...props }: IconProps,
  ref?: React.Ref<SVGSVGElement>,
  badge?: IconBadge,
) {
  // The mask id depends only on the circle, so every icon with the same badge corner shares it.
  const mask = badge ? `kn-cut-${badge.cx}-${badge.cy}-${badge.r}`.replace(/\./g, "_") : undefined;
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {badge ? (
        <>
          <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="#fff" />
            <circle cx={badge.cx} cy={badge.cy} r={badge.r} fill="#000" />
          </mask>
          <path d={d} mask={`url(#${mask})`} />
          <path d={badge.d} />
        </>
      ) : (
        <path d={d} />
      )}
    </svg>
  );
}

/** Build an icon component from a 24×24 path string, optionally with a badge. */
export function createIcon(name: string, d: string, badge?: IconBadge): IconComponent {
  const Icon = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => renderIcon(d, props, ref, badge));
  Icon.displayName = name;
  return Icon;
}
