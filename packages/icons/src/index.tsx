import * as React from "react";

import { renderIcon, type IconProps } from "./create-icon";
import { iconPaths } from "./paths";

export * from "./create-icon";
export * from "./icons";
export { iconPaths } from "./paths";
export { iconCategories, iconCategoryList } from "./meta";

export type IconName = keyof typeof iconPaths;
/** All icon names, handy for pickers and galleries. */
export const iconNames = /* @__PURE__ */ Object.keys(iconPaths) as IconName[];

/** Render any Kinetic icon by name, e.g. <Icon name="bell" />. Works in server components. */
export const Icon = /* @__PURE__ */ React.forwardRef<SVGSVGElement, IconProps & { name: IconName }>(function Icon({ name, ...props }, ref) {
  return renderIcon(iconPaths[name], props, ref);
});
