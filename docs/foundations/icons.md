---
title: Icons
description: Every UI icon, the Tangerina, Deformable and Forma brand marks and the logos the sites link to, each an SVG on a 24 by 24 frame.
order: 8
source: src/assets/icons
---

Import an icon as an SVG component and draw it with `Icon`, which sets its size and takes the color of the text around
it. Components that show an icon, such as `Button` and `Card`, take the import itself in their `icon` property.

```astro
---
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import download from "@tangerina-io/forma/assets/icons/download.svg";
---

<Icon src={download} variant="small" />
```

## All icons

The outlined icons draw their lines at the border's width at any size. Brand marks are Tangerina's own; logos belong to
the companies they name and only link to them.

Every file is in `@tangerina-io/forma/assets/icons/`. Import one by its file name, such as
`import arrowUpRight from "@tangerina-io/forma/assets/icons/arrow-up-right.svg";`.

<!-- live-example: foundations/icons/all-icons -->

### Icons

- `app-window.svg`: a site or an app window, such as a site's settings.
- `arrow-full.svg`: an arrow with a shaft, for sending or moving on.
- `arrow-up-right.svg`: a link that leaves the site or opens in a new tab.
- `arrow.svg`: a chevron, for a menu that opens, a trail and the next or previous page.
- `badge-check.svg`: something checked and approved.
- `ban.svg`: something blocked or refused.
- `blend.svg`: two shapes that overlap, such as objects that collide.
- `blocks.svg`: blocks that fit together, such as connected apps.
- `book-open.svg`: documentation and guides.
- `box.svg`: a product or a package.
- `check-check.svg`: deliveries or steps that went through, such as sent events.
- `check.svg`: a checked choice, a copied text or a feature a plan includes.
- `code-xml.svg`: markup or source code.
- `code.svg`: code in general.
- `cog.svg`: the machinery that does the work, such as an engine.
- `compass.svg`: finding the way, such as a first step.
- `computer.svg`: a computer, or the system setting of the theme switch.
- `copy.svg`: copy to the clipboard.
- `credit-card.svg`: a payment card and payments.
- `download.svg`: download a file.
- `eye-off.svg`: hide what a field holds, such as a password.
- `eye.svg`: show what a field holds, such as a password.
- `file-text.svg`: a document or a page of text.
- `file.svg`: a file of any kind.
- `gift.svg`: a gift or a free offer.
- `hammer.svg`: building and tools.
- `hand.svg`: a hand that presses or holds, such as an object that keeps a dent.
- `headset.svg`: support.
- `history.svg`: a history of past events.
- `hourglass.svg`: time running out or waiting.
- `house.svg`: the home page.
- `key-round.svg`: a key, such as a license key.
- `layers.svg`: layers stacked on each other.
- `link.svg`: a link to copy or share.
- `list-filter.svg`: filter a list.
- `log-out.svg`: sign out.
- `mail.svg`: email.
- `message-circle.svg`: a message or a chat.
- `minus.svg`: take away or collapse.
- `monitor-smartphone.svg`: devices, a computer and a phone.
- `moon.svg`: the dark theme.
- `package.svg`: a package to install or download.
- `paperclip.svg`: attach a file.
- `pause.svg`: pause a video.
- `pencil.svg`: edit, such as a picture.
- `play.svg`: play a video.
- `plus.svg`: add or expand.
- `puzzle.svg`: a plugin or an add-on.
- `pyramid.svg`: a solid shape, such as a tetrahedron.
- `receipt.svg`: invoices and receipts.
- `repeat.svg`: something that renews, such as a subscription.
- `retry.svg`: try again.
- `search.svg`: search.
- `shapes.svg`: shapes, such as a design system.
- `shield-check.svg`: security and privacy.
- `shield-user.svg`: an administrator.
- `sidebar.svg`: open or close a sidebar.
- `spinner.svg`: something loading, as `Spinner` draws it.
- `split.svg`: one path that splits in two, such as one engine in several products.
- `square-key.svg`: a key in a box, such as an app's client keys.
- `square-pen.svg`: write something new, such as a new chat.
- `square-repeat.svg`: a renewal in a box, such as a subscription.
- `square-stack.svg`: boxes stacked one on another, such as a simulation that steps through frames.
- `square-text.svg`: a case or a note in a box, such as a support case.
- `stop.svg`: stop something running, such as an answer being written.
- `sun.svg`: the light theme.
- `swatch-book.svg`: swatches, such as material presets.
- `toolbox.svg`: a set of tools.
- `user-key.svg`: what an account lets an app reach, such as sign-in scopes.
- `user.svg`: an account.
- `users.svg`: several accounts, such as a team.
- `wallet.svg`: a wallet or a saved way to pay.
- `webhook.svg`: webhooks and events sent to another server.

### Brand marks

- `tangerina.svg`: the Tangerina mark, as `Logo` and `Avatar` draw it.
- `deformable.svg`: the Deformable mark.
- `forma.svg`: the Forma mark.

### Logos

- `claude.svg`: Claude, for a link that opens a page in Claude.
- `github.svg`: GitHub, for a link to a repository or a profile.
- `instagram.svg`: Instagram, for a link to a profile.
- `linkedin.svg`: LinkedIn, for a link to a profile.
- `mcp.svg`: the Model Context Protocol, for a link to connect an MCP server.
- `openai.svg`: OpenAI, for a link that opens a page in ChatGPT.
- `youtube.svg`: YouTube, for a link to a channel.
