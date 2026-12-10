---
title: Components
description: Every component of the package by folder, each with a page of examples and a link to its properties.
order: 9
---

A component is imported by its folder and name, such as `@tangerina-io/forma/components/interactive/Button.astro`.
Every component takes `render`, which leaves it out when `false`, and most take utility classes through `class`.

A component's page has its examples, with their source. Its properties are in the
[Components API Reference](/forma/api-references/components/overview/).

## Content

Blocks that carry a page's words: notices, lists, trails and calls to action.

- [Breadcrumbs](/forma/components/content/breadcrumbs/): The trail of pages above the one shown, each a link back up.
- [CallToAction](/forma/components/content/call-to-action/): A band that closes a page with a title, a line of text and its buttons.
- [DetailList](/forma/components/content/detail-list/): A list of terms and their values, such as an invoice's details.
- [DetailListItem](/forma/components/content/detail-list-item/): One term and its value in a DetailList.
- [EmptyState](/forma/components/content/empty-state/): The message a list or a page shows when it holds nothing yet, with what to do next.
- [FileList](/forma/components/content/file-list/): A list of files, each a row with its icon, name and size.
- [MessageThread](/forma/components/content/message-thread/): A conversation, as signed cards or as chat bubbles.
- [NoScriptNotice](/forma/components/content/no-script-notice/): The notice a page shows when JavaScript is off.
- [Notice](/forma/components/content/notice/): A banner that tells the reader of a state, news, a risk or a failure.
- [PageHeader](/forma/components/content/page-header/): A page's title and the sentence under it, at the top of the page.
- [PageSequence](/forma/components/content/page-sequence/): Links to the page before and the page after, at the end of a guide.
- [ResultList](/forma/components/content/result-list/): The results of a search, as a page's list or in a search box.
- [SectionHeader](/forma/components/content/section-header/): A section's title and the faded text under it, at the top of the section.
- [StepsTimeline](/forma/components/content/steps-timeline/): A few steps in order, each an icon, a title and a line of text.
- [TableOfContents](/forma/components/content/table-of-contents/): The page's headings as links, beside the article or folded at its top.

## Form

Fields and the form that sends them, with their labels, hints and limits.

- [ChatComposer](/forma/components/form/chat-composer/): The box a message is written in, with its attachments and Send button.
- [Choice](/forma/components/form/choice/): A checkbox, a radio button or a switch, with its label.
- [Fieldset](/forma/components/form/fieldset/): A group of fields under one legend.
- [FileField](/forma/components/form/file-field/): A field that takes files, by picking, dropping or pasting them.
- [Form](/forma/components/form/form/): A form that checks its fields, sends them and shows how it went.
- [HiddenForm](/forma/components/form/hidden-form/): A form with no fields of its own, posted by a button elsewhere on the page.
- [Input](/forma/components/form/input/): A one-line field set up for its kind of value, such as text, email, password or search.
- [InputList](/forma/components/form/input-list/): A list of one-line fields that grows and shrinks with Add and Delete.
- [PictureField](/forma/components/form/picture-field/): A field that picks, crops and sends an account's picture.
- [Range](/forma/components/form/range/): A slider that picks a number between two bounds.
- [Select](/forma/components/form/select/): A field that picks one value from a list.
- [Textarea](/forma/components/form/textarea/): A field of several lines that grows with its text.

## Global

The parts every page shares: the bar, the footer, the sidebar and the tooltip.

- [Footer](/forma/components/global/footer/): The page's footer: the logo, link columns, the theme switch and the legal row.
- [Logo](/forma/components/global/logo/): The Tangerina mark and name, alone or as the link home.
- [Nav](/forma/components/global/nav/): The bar at the top of every page, with its menu on a phone.
- [NavLink](/forma/components/global/nav-link/): One link of the bar's menu.
- [SidebarNav](/forma/components/global/sidebar-nav/): The sidebar of a set of pages, in folders, and its bar on a phone.
- [SkipLink](/forma/components/global/skip-link/): The first link of a page, which skips the bar for keyboard readers.
- [ThemeSelect](/forma/components/global/theme-select/): The switch between the system, light and dark themes.
- [Tooltip](/forma/components/global/tooltip/): The one tooltip of a page, shown for elements that ask for it by attribute.
- [UserMenu](/forma/components/global/user-menu/): The signed-in account's menu: its picture, name, links and Sign out.

## Interactive

Controls that respond to a press: buttons, menus, tabs, dialogs and pagers.

- [Accordion](/forma/components/interactive/accordion/): A set of items that open and close, one or several at a time.
- [AccordionItem](/forma/components/interactive/accordion-item/): One item of an Accordion: a heading that opens its content.
- [Button](/forma/components/interactive/button/): A button, or a link drawn as one, with words or a mark such as play, close or an arrow.
- [Dropdown](/forma/components/interactive/dropdown/): A button that opens a menu or a panel under it.
- [Marquee](/forma/components/interactive/marquee/): A row of items that scrolls on its own, without end.
- [Modal](/forma/components/interactive/modal/): A dialog over the page, which keeps the reader until it closes.
- [Pager](/forma/components/interactive/pager/): The buttons that step through the pages of a list, and its range.
- [SearchDialog](/forma/components/interactive/search-dialog/): A search field that opens in a box over the page, with its results.
- [SearchPager](/forma/components/interactive/search-pager/): A search field over a list, which filters and pages it.
- [Slider](/forma/components/interactive/slider/): A row of slides that scrolls sideways, with its arrows.
- [SplitButton](/forma/components/interactive/split-button/): A button with a second one beside it that opens more choices.
- [SuggestionCards](/forma/components/interactive/suggestion-cards/): A few cards of words to pick from, such as questions to ask.
- [TabLink](/forma/components/interactive/tab-link/): One tab of a Tabs set.
- [Tabs](/forma/components/interactive/tabs/): Panels behind a row of tabs, shown one at a time.

## Item

One item of a set, such as a card or a price plan.

- [Card](/forma/components/item/card/): A box for one item of a set, with its icon or picture, title, text and button.
- [PricingPlan](/forma/components/item/pricing-plan/): One plan of a price table: its price, what it includes and its button.

## Media

Icons, pictures, videos, avatars and the spinner.

- [Avatar](/forma/components/media/avatar/): An account's picture, or its initials when it has none.
- [Icon](/forma/components/media/icon/): An SVG icon at one of the set sizes, in the color of the text.
- [Img](/forma/components/media/img/): A picture, sized and compressed for the screens it shows on.
- [Overlay](/forma/components/media/overlay/): A tint over a picture or a video, so the text on it reads.
- [ShowcaseVideo](/forma/components/media/showcase-video/): A video that plays in its frame, with a title and text over it.
- [Spinner](/forma/components/media/spinner/): A turning mark that shows something is loading.
- [Video](/forma/components/media/video/): A video in a frame, playing on its own or with controls.

## Section

Sections of a page whose styles or scripts act on the section itself.

- [AuthSplit](/forma/components/section/auth-split/): The sign-in page's layout: the form beside a picture.
- [HeroScroll](/forma/components/section/hero-scroll/): A first section over a video that plays as the page scrolls.

## Typography

Headings, paragraphs, links, long text, code and keys.

- [Code](/forma/components/typography/code/): Code in a line of text, or a block with a Copy button and, when given, a header naming its language.
- [Eyebrow](/forma/components/typography/eyebrow/): The short line over a heading that says where it sits.
- [Heading](/forma/components/typography/heading/): A heading at any level, in any of the type styles, with its link.
- [Key](/forma/components/typography/key/): A key to press, or a combination with a box for each key.
- [Paragraph](/forma/components/typography/paragraph/): A paragraph in one of the type styles.
- [RichText](/forma/components/typography/rich-text/): Written HTML, such as a guide or legal terms, in the page's styles.
- [TextLink](/forma/components/typography/text-link/): An underlined link, in a sentence or on its own.

## Utility

Parts with little or nothing to see, such as the page head and dates.

- [BaseHead](/forma/components/utility/base-head/): The tags of a page's head: title, description, social cards, font, theme and layers.
- [DropOnceParameter](/forma/components/utility/drop-once-parameter/): A script that takes a one-time parameter off the address once its news has shown.
- [ExamplePage](/forma/components/utility/example-page/): The page around an example that a documentation page shows in a frame.
- [FormattedDate](/forma/components/utility/formatted-date/): A date written for the reader, in a `time` element.
- [LayerOrder](/forma/components/utility/layer-order/): The order of the cascade layers, set before any style loads.
- [ThemeRestore](/forma/components/utility/theme-restore/): A script that puts the reader's theme back before the page draws.

## Wrapper

Layout: sections, grids, columns and the rows that hold buttons.

- [ButtonWrapper](/forma/components/wrapper/button-wrapper/): A row of buttons that wraps on narrow screens.
- [ContentWrapper](/forma/components/wrapper/content-wrapper/): A block of content laid out and aligned in one column or two.
- [Grid](/forma/components/wrapper/grid/): A grid of a set number of columns per screen width, or as many as fit.
- [Section](/forma/components/wrapper/section/): A band of the page with its theme, its room above and below and its width.
- [SidebarLayout](/forma/components/wrapper/sidebar-layout/): A page with a sidebar, an article and a column beside it, such as a guide.
