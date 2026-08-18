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

export const NAV_ITEMS: NavItem[] = [
  {
    href: ROUTES.notes,
    label: "notas",
  },
  {
    label: "leituras",
    children: [
      { href: ROUTES.readingsFirstPage, label: "todas" },
      { href: ROUTES.collections, label: "coleções" },
      { href: ROUTES.publishers, label: "editoras" },
    ],
  },
  {
    href: ROUTES.buy,
    label: "onde comprar",
  },
];

export const NAV_SOCIAL: NavItem[] = [
  {
    href: "https://www.instagram.com/napaginanove/",
    icon: "instagram",
    target: "_blank",
  },
];

export const AVATAR = {
  "destaque-da-serie": {
    art: "/images/art/star.png",
    bubble: "Destaque <br/ >da série",
  },
  "para-ter-na-estante": {
    art: "/images/art/hearth.png",
    bubble: "Para ter <br /> na estante",
  },
};

export const TAGS = {
  "destaque-da-serie": {
    text: "Destaque <br/ >da série",
  },
  "para-ter-na-estante": {
    text: "Para ter <br /> na estante",
  },
};

export const TOTAL_AMOUNT_ON_SHELF = 238;
