import * as React from "react";

import { renderIcon, mirrorsInRtl, type IconProps } from "./create-icon";
import { iconBadges, iconNameList, iconPaths, iconVariants } from "./paths";

export * from "./create-icon";
export * from "./icons";
export { iconPaths, iconVariants, iconBadges } from "./paths";
export { iconCategories, iconCategoryList } from "./meta";

export type IconName = keyof typeof iconPaths | keyof typeof iconVariants;
/** Every icon name, drawn icons first, then variants (a drawn icon with a badge). */
export const iconNames = iconNameList as readonly IconName[] as IconName[];

/** Render any Kinetic icon by name, e.g. <Icon name="bell" /> or <Icon name="folder-lock" />. Works in server components. */
export const Icon = /* @__PURE__ */ React.forwardRef<SVGSVGElement, IconProps & { name: IconName }>(function Icon({ name, ...props }, ref) {
  const v = (iconVariants as Record<string, readonly [keyof typeof iconPaths, keyof typeof iconBadges]>)[name];
  const flip = mirrorsInRtl(name);
  return v ? renderIcon(iconPaths[v[0]], props, ref, iconBadges[v[1]], flip) : renderIcon(iconPaths[name as keyof typeof iconPaths], props, ref, undefined, flip);
});
