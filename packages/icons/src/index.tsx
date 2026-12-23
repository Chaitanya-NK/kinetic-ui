import * as React from "react";

import { createIcon, type IconProps } from "./create-icon";
import { extraIconPaths } from "./extra";

export * from "./create-icon";
export * from "./extra-icons";

const CIRCLE = "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z";

/** Every icon's path data, keyed by kebab-case name. */
// One constant per path, so a bundler keeps only the icons an app imports.
const P_HOME = "M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z";
const P_SEARCH = "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5L21 21";
const P_USER = "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6";
const P_USERS = "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.5 2.9-5.5 6.5-5.5s6.5 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.8c2.2.6 3.5 2.4 3.5 5.2";
const P_SETTINGS = "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1";
const P_BELL = "M6 10a6 6 0 0 1 12 0v4l2 3H4l2-3zM10 20a2 2 0 0 0 4 0";
const P_MAIL = "M3 5h18v14H3zM3 6l9 7 9-7";
const P_CHAT = "M4 4h16v12H9l-5 4z";
const P_HEART = "M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z";
const P_STAR = "M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z";
const P_BOOKMARK = "M6 3h12v18l-6-4-6 4z";
const P_CALENDAR = "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4";
const P_CLOCK = CIRCLE + "M12 7v5l3 2";
const P_CAMERA = "M3 8h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z";
const P_IMAGE = "M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01";
const P_VIDEO = "M3 6h12v12H3zM15 10l6-3v10l-6-3";
const P_MIC = "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM5 11a7 7 0 0 0 14 0M12 18v3";
const P_PLAY = "M7 4l13 8-13 8z";
const P_PAUSE = "M7 4h3v16H7zM14 4h3v16h-3z";
const P_DOWNLOAD = "M12 3v12M7 10l5 5 5-5M4 19h16";
const P_UPLOAD = "M12 21V9M7 14l5-5 5 5M4 5h16";
const P_SHARE = "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 10.5l6.8-4M8.6 13.5l6.8 4";
const P_LINK = "M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1";
const P_LOCK = "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4";
const P_UNLOCK = "M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.5-2";
const P_EYE = "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z";
const P_EYE_OFF = "M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.8M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.7-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2";
const P_TRASH = "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6";
const P_EDIT = "M4 20h4L19 9l-4-4L4 16zM14 6l4 4";
const P_COPY = "M8 8h12v12H8zM16 8V4H4v12h4";
const P_PLUS = "M12 5v14M5 12h14";
const P_MINUS = "M5 12h14";
const P_X = "M6 6l12 12M18 6L6 18";
const P_CHECK = "M5 12.5l4.5 4.5L19 7";
const P_CHEVRON_RIGHT = "M9 5l7 7-7 7";
const P_CHEVRON_LEFT = "M15 5l-7 7 7 7";
const P_CHEVRON_DOWN = "M5 9l7 7 7-7";
const P_CHEVRON_UP = "M5 15l7-7 7 7";
const P_ARROW_RIGHT = "M4 12h16M14 6l6 6-6 6";
const P_ARROW_UP_RIGHT = "M7 17L17 7M8 7h9v9";
const P_REFRESH = "M20 11a8 8 0 0 0-14.6-4.5M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5M20 20v-4h-4";
const P_FILTER = "M3 5h18l-7 8v6l-4 2v-8z";
const P_SLIDERS = "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 4v4M10 10v4M18 16v4";
const P_GRID = "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z";
const P_LIST = "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01";
const P_MENU = "M4 6h16M4 12h16M4 18h16";
const P_MORE = "M5 12h.01M12 12h.01M19 12h.01";
const P_CART = "M3 4h2l2.5 11h11L21 7H6.5M9 20h.01M18 20h.01";
const P_CARD = "M3 6h18v12H3zM3 10h18M7 15h4";
const P_WALLET = "M3 7h16v13H3zM3 7l12-4v4M16 13h2";
const P_TAG = "M3 12V3h9l9 9-9 9zM8 8h.01";
const P_GLOBE = CIRCLE + "M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18";
const P_MAP_PIN = "M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";
const P_SUN = "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M1 12h2M21 12h2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4";
const P_MOON = "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z";
const P_CLOUD = "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9z";
const P_BOLT = "M13 2L4 14h7l-1 8 9-12h-7z";
const P_CODE = "M8 6l-6 6 6 6M16 6l6 6-6 6";
const P_TERMINAL = "M3 4h18v16H3zM7 9l3 3-3 3M13 15h4";
const P_DATABASE = "M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3";
const P_FILE = "M6 2h8l5 5v15H6zM14 2v5h5";
const P_FOLDER = "M3 6h6l2 2h10v11H3z";
const P_CHART = "M4 20V10M10 20V4M16 20v-7M2 20h20";
const P_TRENDING = "M3 17l6-6 4 4 8-8M15 7h6v6";
const P_INFO = CIRCLE + "M12 11v6M12 7.5h.01";
const P_ALERT = "M12 3l10 18H2zM12 10v5M12 18h.01";
const P_SPARKLE = "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z";
const P_COMMAND = "M9 9V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z";
const P_LAYERS = "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5";

/** Every base icon's path data, keyed by kebab-case name. */
const baseIconPaths = {
  home: P_HOME,
  search: P_SEARCH,
  user: P_USER,
  users: P_USERS,
  settings: P_SETTINGS,
  bell: P_BELL,
  mail: P_MAIL,
  chat: P_CHAT,
  heart: P_HEART,
  star: P_STAR,
  bookmark: P_BOOKMARK,
  calendar: P_CALENDAR,
  clock: P_CLOCK,
  camera: P_CAMERA,
  image: P_IMAGE,
  video: P_VIDEO,
  mic: P_MIC,
  play: P_PLAY,
  pause: P_PAUSE,
  download: P_DOWNLOAD,
  upload: P_UPLOAD,
  share: P_SHARE,
  link: P_LINK,
  lock: P_LOCK,
  unlock: P_UNLOCK,
  eye: P_EYE,
  "eye-off": P_EYE_OFF,
  trash: P_TRASH,
  edit: P_EDIT,
  copy: P_COPY,
  plus: P_PLUS,
  minus: P_MINUS,
  x: P_X,
  check: P_CHECK,
  "chevron-right": P_CHEVRON_RIGHT,
  "chevron-left": P_CHEVRON_LEFT,
  "chevron-down": P_CHEVRON_DOWN,
  "chevron-up": P_CHEVRON_UP,
  "arrow-right": P_ARROW_RIGHT,
  "arrow-up-right": P_ARROW_UP_RIGHT,
  refresh: P_REFRESH,
  filter: P_FILTER,
  sliders: P_SLIDERS,
  grid: P_GRID,
  list: P_LIST,
  menu: P_MENU,
  more: P_MORE,
  cart: P_CART,
  card: P_CARD,
  wallet: P_WALLET,
  tag: P_TAG,
  globe: P_GLOBE,
  "map-pin": P_MAP_PIN,
  sun: P_SUN,
  moon: P_MOON,
  cloud: P_CLOUD,
  bolt: P_BOLT,
  code: P_CODE,
  terminal: P_TERMINAL,
  database: P_DATABASE,
  file: P_FILE,
  folder: P_FOLDER,
  chart: P_CHART,
  trending: P_TRENDING,
  info: P_INFO,
  alert: P_ALERT,
  sparkle: P_SPARKLE,
  command: P_COMMAND,
  layers: P_LAYERS,
} as const;

/** Every icon's path data (original + extended set), keyed by kebab-case name. */
// Built with a call marked pure (not a spread) so apps that never use the tables don't keep them.
export const iconPaths: typeof baseIconPaths & typeof extraIconPaths = /* @__PURE__ */ Object.assign({}, baseIconPaths, extraIconPaths);

export type IconName = keyof typeof iconPaths;
/** All icon names, handy for pickers and galleries. */
export const iconNames = /* @__PURE__ */ Object.keys(iconPaths) as IconName[];

export const HomeIcon = /* @__PURE__ */ createIcon("HomeIcon", P_HOME);
export const SearchIcon = /* @__PURE__ */ createIcon("SearchIcon", P_SEARCH);
export const UserIcon = /* @__PURE__ */ createIcon("UserIcon", P_USER);
export const UsersIcon = /* @__PURE__ */ createIcon("UsersIcon", P_USERS);
export const SettingsIcon = /* @__PURE__ */ createIcon("SettingsIcon", P_SETTINGS);
export const BellIcon = /* @__PURE__ */ createIcon("BellIcon", P_BELL);
export const MailIcon = /* @__PURE__ */ createIcon("MailIcon", P_MAIL);
export const ChatIcon = /* @__PURE__ */ createIcon("ChatIcon", P_CHAT);
export const HeartIcon = /* @__PURE__ */ createIcon("HeartIcon", P_HEART);
export const StarIcon = /* @__PURE__ */ createIcon("StarIcon", P_STAR);
export const BookmarkIcon = /* @__PURE__ */ createIcon("BookmarkIcon", P_BOOKMARK);
export const CalendarIcon = /* @__PURE__ */ createIcon("CalendarIcon", P_CALENDAR);
export const ClockIcon = /* @__PURE__ */ createIcon("ClockIcon", P_CLOCK);
export const CameraIcon = /* @__PURE__ */ createIcon("CameraIcon", P_CAMERA);
export const ImageIcon = /* @__PURE__ */ createIcon("ImageIcon", P_IMAGE);
export const VideoIcon = /* @__PURE__ */ createIcon("VideoIcon", P_VIDEO);
export const MicIcon = /* @__PURE__ */ createIcon("MicIcon", P_MIC);
export const PlayIcon = /* @__PURE__ */ createIcon("PlayIcon", P_PLAY);
export const PauseIcon = /* @__PURE__ */ createIcon("PauseIcon", P_PAUSE);
export const DownloadIcon = /* @__PURE__ */ createIcon("DownloadIcon", P_DOWNLOAD);
export const UploadIcon = /* @__PURE__ */ createIcon("UploadIcon", P_UPLOAD);
export const ShareIcon = /* @__PURE__ */ createIcon("ShareIcon", P_SHARE);
export const LinkIcon = /* @__PURE__ */ createIcon("LinkIcon", P_LINK);
export const LockIcon = /* @__PURE__ */ createIcon("LockIcon", P_LOCK);
export const UnlockIcon = /* @__PURE__ */ createIcon("UnlockIcon", P_UNLOCK);
export const EyeIcon = /* @__PURE__ */ createIcon("EyeIcon", P_EYE);
export const EyeOffIcon = /* @__PURE__ */ createIcon("EyeOffIcon", P_EYE_OFF);
export const TrashIcon = /* @__PURE__ */ createIcon("TrashIcon", P_TRASH);
export const EditIcon = /* @__PURE__ */ createIcon("EditIcon", P_EDIT);
export const CopyIcon = /* @__PURE__ */ createIcon("CopyIcon", P_COPY);
export const PlusIcon = /* @__PURE__ */ createIcon("PlusIcon", P_PLUS);
export const MinusIcon = /* @__PURE__ */ createIcon("MinusIcon", P_MINUS);
export const XIcon = /* @__PURE__ */ createIcon("XIcon", P_X);
export const CheckIcon = /* @__PURE__ */ createIcon("CheckIcon", P_CHECK);
export const ChevronRightIcon = /* @__PURE__ */ createIcon("ChevronRightIcon", P_CHEVRON_RIGHT);
export const ChevronLeftIcon = /* @__PURE__ */ createIcon("ChevronLeftIcon", P_CHEVRON_LEFT);
export const ChevronDownIcon = /* @__PURE__ */ createIcon("ChevronDownIcon", P_CHEVRON_DOWN);
export const ChevronUpIcon = /* @__PURE__ */ createIcon("ChevronUpIcon", P_CHEVRON_UP);
export const ArrowRightIcon = /* @__PURE__ */ createIcon("ArrowRightIcon", P_ARROW_RIGHT);
export const ArrowUpRightIcon = /* @__PURE__ */ createIcon("ArrowUpRightIcon", P_ARROW_UP_RIGHT);
export const RefreshIcon = /* @__PURE__ */ createIcon("RefreshIcon", P_REFRESH);
export const FilterIcon = /* @__PURE__ */ createIcon("FilterIcon", P_FILTER);
export const SlidersIcon = /* @__PURE__ */ createIcon("SlidersIcon", P_SLIDERS);
export const GridIcon = /* @__PURE__ */ createIcon("GridIcon", P_GRID);
export const ListIcon = /* @__PURE__ */ createIcon("ListIcon", P_LIST);
export const MenuIcon = /* @__PURE__ */ createIcon("MenuIcon", P_MENU);
export const MoreIcon = /* @__PURE__ */ createIcon("MoreIcon", P_MORE);
export const CartIcon = /* @__PURE__ */ createIcon("CartIcon", P_CART);
export const CardIcon = /* @__PURE__ */ createIcon("CardIcon", P_CARD);
export const WalletIcon = /* @__PURE__ */ createIcon("WalletIcon", P_WALLET);
export const TagIcon = /* @__PURE__ */ createIcon("TagIcon", P_TAG);
export const GlobeIcon = /* @__PURE__ */ createIcon("GlobeIcon", P_GLOBE);
export const MapPinIcon = /* @__PURE__ */ createIcon("MapPinIcon", P_MAP_PIN);
export const SunIcon = /* @__PURE__ */ createIcon("SunIcon", P_SUN);
export const MoonIcon = /* @__PURE__ */ createIcon("MoonIcon", P_MOON);
export const CloudIcon = /* @__PURE__ */ createIcon("CloudIcon", P_CLOUD);
export const BoltIcon = /* @__PURE__ */ createIcon("BoltIcon", P_BOLT);
export const CodeIcon = /* @__PURE__ */ createIcon("CodeIcon", P_CODE);
export const TerminalIcon = /* @__PURE__ */ createIcon("TerminalIcon", P_TERMINAL);
export const DatabaseIcon = /* @__PURE__ */ createIcon("DatabaseIcon", P_DATABASE);
export const FileIcon = /* @__PURE__ */ createIcon("FileIcon", P_FILE);
export const FolderIcon = /* @__PURE__ */ createIcon("FolderIcon", P_FOLDER);
export const ChartIcon = /* @__PURE__ */ createIcon("ChartIcon", P_CHART);
export const TrendingIcon = /* @__PURE__ */ createIcon("TrendingIcon", P_TRENDING);
export const InfoIcon = /* @__PURE__ */ createIcon("InfoIcon", P_INFO);
export const AlertIcon = /* @__PURE__ */ createIcon("AlertIcon", P_ALERT);
export const SparkleIcon = /* @__PURE__ */ createIcon("SparkleIcon", P_SPARKLE);
export const CommandIcon = /* @__PURE__ */ createIcon("CommandIcon", P_COMMAND);
export const LayersIcon = /* @__PURE__ */ createIcon("LayersIcon", P_LAYERS);

/** Render any icon by name, e.g. <Icon name="bell" />. */
export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const d = iconPaths[name];
  const C = React.useMemo(() => createIcon(name, d), [name, d]);
  return <C {...props} />;
}
