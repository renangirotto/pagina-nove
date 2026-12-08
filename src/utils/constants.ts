import IconBookmarkBook from "iconoir/icons/bookmark-book.svg";
import IconBookStack from "iconoir/icons/book-stack.svg";
import IconInstagram from "iconoir/icons/instagram.svg";
import IconPost from "iconoir/icons/post.svg";
import IconShoppingBag from "iconoir/icons/shopping-bag.svg";

type NavChild = {
  href: string;
  icon?: string;
  label?: string;
  target?: string;
};

type NavItem =
  | {
      href: string;
      icon?: string;
      label?: string;
      target?: string;
      children?: never;
    }
  | {
      href?: never;
      icon?: string;
      label?: string;
      target?: never;
      children: NavChild[];
    };

export const AVATAR = {
  heart: "/images/art/heart.svg",
  star: "/images/art/star.svg",
};

export const PATH_IMG_COVERS = "/images/covers";

export const ROUTES = {
  buy: "/onde-comprar/",
  collections: "/colecoes/",
  home: "/",
  notes: "/notas/",
  publishers: "/editoras/",
  readings: "/leituras/",
  readingsFirstPage: "/leituras/1/",
  search: "/leituras/busca/",
};

export const NAV_ITEMS = [
  { text: "notas", href: ROUTES.notes },
  { text: "leituras", href: ROUTES.readingsFirstPage },
  { text: "editoras", href: ROUTES.publishers },
  { text: "onde comprar", href: ROUTES.buy },
];

export const NAV_ITEMS_MOBILE = [
  { href: ROUTES.notes, icon: IconPost, text: "notas" },
  { href: ROUTES.readingsFirstPage, icon: IconBookmarkBook, text: "leituras" },
  { href: ROUTES.publishers, icon: IconBookStack, text: "editoras" },
  { href: ROUTES.buy, icon: IconShoppingBag, text: "onde comprar" },
];

export const NAV_SOCIAL = [
  {
    icon: IconInstagram,
    href: "https://www.instagram.com/napaginanove/",
    label: "Instagram",
  },
];

export const TAGS = {
  "destaque-da-serie": {
    id: "destaque-da-serie",
    text: "Destaque da série",
  },
  "para-ter-na-estante": {
    id: "para-ter-na-estante",
    text: "Para ter  na estante",
  },
};

export const TOTAL_AMOUNT_ON_SHELF = 238;
