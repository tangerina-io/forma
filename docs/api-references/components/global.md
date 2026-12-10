---
title: "Global"
description: "The parts every page shares: the bar, the footer, the sidebar and the tooltip."
order: 4
source: "src/components/global"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## Footer {#footer}

**Component** · `src/components/global/Footer.astro`

```ts
import Footer from "@tangerina-io/forma/components/global/Footer.astro";

interface Props {
  render?: boolean;
  legal: FooterLink[];
  variant?: "default" | "legal";
  columns?: { heading: string; links: FooterLink[] }[];
  homeUrl?: string;
}
```

The page's footer: the logo, link columns, the theme switch and the legal row.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `legal` (`FooterLink[]`): Legal links beside the copyright.
- `variant` (`"default"` or `"legal"`): `default` is the page's footer. `legal` is its bottom row alone, laid out by its own width, to close a narrow column, such as a sign-in form beside a picture. Default `"default"`.
- `columns` (`{ heading: string; links: FooterLink[] }[]`): Link columns beside the logo, each under its heading. A site links its own pages by path, the others in full. Only with `variant` `"default"`. Default `[]`.
- `homeUrl` (`string`): Where the logo leads: the company site's home page. Only with `variant` `"default"`.

**See also** [Guide: Footer](/forma/components/global/footer/) · [Styles: Faded link](/forma/api-references/styles/links/#faded-link)

## Logo {#logo}

**Component** · `src/components/global/Logo.astro`

```ts
import Logo from "@tangerina-io/forma/components/global/Logo.astro";

interface Props {
  render?: boolean;
  suffix?: string;
  href?: string;
  label?: string;
  variant?: "full" | "collapse";
}
```

The Tangerina mark and name, alone or as the link home.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `suffix` (`string`): Word after the name that names the site, such as `Help`.
- `href` (`string`): Makes the logo a link home: set at the logo size, dimming on hover. Only with `label`.
- `label` (`string`): The link's name, read out in place of the logo, such as the site's name. Only with `href`.
- `variant` (`"full"` or `"collapse"`): `collapse` hides the name on narrow screens, keeping the mark and suffix. Default `"full"`.

**See also** [Guide: Logo](/forma/components/global/logo/)

## Nav {#nav}

**Component** · `src/components/global/Nav.astro`

```ts
import Nav from "@tangerina-io/forma/components/global/Nav.astro";

interface Props {
  render?: boolean;
  siteName: string;
  suffix?: string;
  compactLogoLink?: boolean;
  overlap?: boolean;
  topTheme?: "light" | "dark";
}
```

The bar at the top of every page, with its menu on a phone.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `siteName` (`string`): The site's name, read out for the logo link.
- `suffix` (`string`): Word after the logo's name that names the site, such as `Help`. On a phone the name hides and the mark and word stay.
- `compactLogoLink` (`boolean`): Wraps the logo link in a box that sets the bar's height, so the link and its focus ring stay only as tall as the logo. Default `false`.
- `overlap` (`boolean`): Fix the nav over the page. Default `false`.
- `topTheme` (`"light"` or `"dark"`): Theme for the bar at the top of the page, before it takes its background.

**Slots**

It takes the `actions` slot, the default slot and the `bar` slot.

**See also** [Guide: Nav](/forma/components/global/nav/)

## NavLink {#navlink}

**Component** · `src/components/global/NavLink.astro`

```ts
import NavLink from "@tangerina-io/forma/components/global/NavLink.astro";

interface Props {
  render?: boolean;
  href: string;
}
```

One link of the bar's menu.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `href` (`string`): Link destination. The current URL is marked automatically.

**Attributes**

Any other attribute of `<a>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: NavLink](/forma/components/global/nav-link/) · [Styles: Faded link](/forma/api-references/styles/links/#faded-link)

## SidebarNav {#sidebarnav}

**Component** · `src/components/global/SidebarNav.astro`

```ts
import SidebarNav from "@tangerina-io/forma/components/global/SidebarNav.astro";

interface Props {
  render?: boolean;
  label: string;
  items: Item[];
  current?: string;
  trail?: string[];
}
```

The sidebar of a set of pages, in folders, and its bar on a phone.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Accessible label of the nav.
- `items` (`Item[]`): Links and groups, in order. Links in a row share one list.
- `current` (`string`): Address of the page shown. Its link is highlighted and its folder is open.
- `trail` (`string[]`): Where the page sits, from the widest place to the page, shown in the bar that opens the sidebar on a narrow screen. Default `[]`.

**Slots**

It takes the default slot.

**See also** [Guide: SidebarNav](/forma/components/global/sidebar-nav/) · [Styles: Faded link](/forma/api-references/styles/links/#faded-link)

## SkipLink {#skiplink}

**Component** · `src/components/global/SkipLink.astro`

```ts
import SkipLink from "@tangerina-io/forma/components/global/SkipLink.astro";

interface Props {
  render?: boolean;
  target?: string;
  label?: string;
}
```

The first link of a page, which skips the bar for keyboard readers.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `target` (`string`): Target ID, without `#`. Default `"main"`.
- `label` (`string`): Link text. Default `"Skip to main content"`.

**See also** [Guide: SkipLink](/forma/components/global/skip-link/)

## ThemeSelect {#themeselect}

**Component** · `src/components/global/ThemeSelect.astro`

```ts
import ThemeSelect from "@tangerina-io/forma/components/global/ThemeSelect.astro";

interface Props {
  render?: boolean;
}
```

The switch between the system, light and dark themes.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.

**See also** [Guide: ThemeSelect](/forma/components/global/theme-select/)

## Tooltip {#tooltip}

**Component** · `src/components/global/Tooltip.astro`

```ts
import Tooltip from "@tangerina-io/forma/components/global/Tooltip.astro";

interface Props {
  render?: boolean;
}
```

The one tooltip of a page, shown for elements that ask for it by attribute.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.

**See also** [Guide: Tooltip](/forma/components/global/tooltip/)

## UserMenu {#usermenu}

**Component** · `src/components/global/UserMenu.astro`

```ts
import UserMenu from "@tangerina-io/forma/components/global/UserMenu.astro";

interface Props {
  render?: boolean;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  links?: UserMenuLink[];
  signOutHref?: string;
  signOutLabel?: string;
  label?: string;
  variant?: "default" | "nav";
}
```

The signed-in account's menu: its picture, name, links and Sign out.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `name` (`string` or `null`): Name of the signed-in account.
- `email` (`string` or `null`): Email of the signed-in account, shown under the name and whose first letter stands in for an empty name. Required.
- `image` (`string` or `null`): Address of the signed-in account's picture; omit to show its initials.
- `links` (`UserMenuLink[]`): Links under the account, each with an optional icon. Default `[]`.
- `signOutHref` (`string`): Page the sign-out item posts to; omit to show no sign-out item.
- `signOutLabel` (`string`): Text of the sign-out item. Default `"Sign out"`.
- `label` (`string`): Name of the menu, read out with the account's name for the button that opens it. Default `"Account"`.
- `variant` (`"default"` or `"nav"`): Menu style. `nav` sits at the end of a `Nav`'s bar, in its `bar` slot, and below 48rem opens across the screen under the bar, as the nav's own menu does. Default `"default"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: UserMenu](/forma/components/global/user-menu/) · [Styles: Menus](/forma/api-references/styles/menus/)
