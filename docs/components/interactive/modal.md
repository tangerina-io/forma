---
title: Modal
description: A dialog over the page, which keeps the reader until it closes.
order: 6
source: src/components/interactive/Modal.astro
---

```ts
import Modal from "@tangerina-io/forma/components/interactive/Modal.astro";
```

## Examples

### Confirm

The default `small` modal asks one question, in `heading`, and says what the answer does, in `text`. Its buttons answer
it. A button with `data-modal-open` set to the modal's `id` opens it; any element with `data-modal-close` closes it.

<!-- live-example: components/interactive/modal/confirm -->

```astro
---
import Modal from "@tangerina-io/forma/components/interactive/Modal.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
---

<Button emphasis="danger" data-modal-open="remove-device">
  Remove device
</Button>
<Modal
  id="remove-device"
  label="Remove device"
  heading="Remove Studio workstation?"
  text="The license frees a seat. The device can sign in again later."
>
  <ButtonWrapper>
    <Button emphasis="danger" data-modal-close>Remove device</Button>
    <Button emphasis="secondary" data-modal-close autofocus>Cancel</Button>
  </ButtonWrapper>
</Modal>
```

### Side panel and full screen

A `side-panel` slides in from the end of the window, for details beside the list they come from. A `full-screen` modal
covers the whole window. A link to `#` and the modal's `id` opens it too.

<!-- live-example: components/interactive/modal/panels -->

```astro
---
import Modal from "@tangerina-io/forma/components/interactive/Modal.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import DetailList from "@tangerina-io/forma/components/content/DetailList.astro";
import DetailListItem from "@tangerina-io/forma/components/content/DetailListItem.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<ButtonWrapper marginTop="0">
  <Button emphasis="secondary" data-modal-open="device-details">
    View device
  </Button>
  <TextLink href="#license-details">View license</TextLink>
</ButtonWrapper>
<Modal
  id="device-details"
  label="Device details"
  heading="Studio workstation"
  variant="side-panel"
>
  <DetailList class="margin-top-6">
    <DetailListItem term="System">macOS on Arm</DetailListItem>
    <DetailListItem term="Signed in">Nov 28, 2026</DetailListItem>
    <DetailListItem term="License">Standalone, yearly</DetailListItem>
  </DetailList>
</Modal>
<Modal
  id="license-details"
  label="License details"
  heading="Standalone, yearly"
  text="One person, up to two devices at a time."
  variant="full-screen"
>
  <DetailList class="margin-top-6">
    <DetailListItem term="Renews">Nov 28, 2027</DetailListItem>
    <DetailListItem term="Devices">1 of 2</DetailListItem>
  </DetailList>
</Modal>
```

### Near the top

A `top` modal opens near the top of the window, and fills the screen on a phone, as a search box does. It has no heading
and no close button of its own: its content brings them.

<!-- live-example: components/interactive/modal/top -->

```astro
---
import Modal from "@tangerina-io/forma/components/interactive/Modal.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
---

<Button emphasis="secondary" data-modal-open="find-preset">Find a preset</Button
>
<Modal id="find-preset" label="Find a preset" variant="top">
  <div class="flex-horizontal-nowrap align-items-end gap-4 padding-6">
    <Input
      variant="search"
      label="Preset name"
      name="preset"
      highlighted
      class="flex-grow"
    />
    <Button variant="close" emphasis="secondary" data-modal-close />
  </div>
</Modal>
```

## Guidelines

- Use a modal for a question the reader must answer before going on, or a short task. Content the reader may want beside
  the page stays on the page.
- Write the heading as the question the buttons answer, and name each button after what it does: "Remove device",
  "Cancel".
- Give the safe answer `autofocus`, so Enter never takes something away by chance.

## Behavior

- Without an `id` nothing could open the modal, so it draws nothing.
- The modal opens from a `data-modal-open` button, a link to its `id`, or a page address with `?modal=` and its `id`,
  which it then removes from the address. A link opened in a new tab still goes to its page.
- Escape, the close button and a click on the backdrop close it. A page restored by Back or Forward opens with the modal
  closed.
- It sends `modal-open` and `modal-close` events, which bubble, for a page's script. The page behind it does not scroll.

## Accessibility

- The modal is a `dialog` element opened as modal: focus stays inside it, and the page behind is out of reach until it
  closes.
- `label` names the dialog for a screen reader. Set it on every modal, the more so on a `top` one, which has no heading.

View the properties of `Modal` in the [Components API Reference](/forma/api-references/components/interactive/#modal).
