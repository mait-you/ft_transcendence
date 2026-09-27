# Design System

Our design system is in `src/design-tokens.css`.

It gives us common colors, fonts, sizes, radius, and borders.

**Always use the design system when building UI.**

## Colors

Use colors based on what they mean:

* **`bg-*`** : Backgrounds and surfaces.
* **`text-*`** : Text color.
* **`icon-*`** : Icon color.
* **`border-*`** : Border color.

Each group has the same states:

* **`-default` / `-secondary` / `-tertiary`** : Normal UI, from strongest to lightest.
* **`-disabled`** : Disabled state.
* **`-primary`** : Brand blue.
* **`-success`** : Success messages.
* **`-warning`** : Warnings.
* **`-error`** : Errors and delete actions.

## Fonts

* **`font-sans`** : Normal text.
* **`font-display`** : Big headings.
* **`font-mono`** : Code and technical text.

## Text Sizes

Use the existing sizes:

* **`text-xs`**
* **`text-sm`**
* **`text-base`**
* **`text-md`**
* **`text-lg`**
* **`text-xl`**
* **`text-2xl`**
* **`text-3xl`**
* **`text-4xl`**

## Font Weight

* **`font-normal`** : Normal text.
* **`font-medium`** : Slightly stronger text.
* **`font-semibold`** : Sub-headings.
* **`font-bold`** : Headings and strong emphasis.

## Icon Size

* **`size-icon-xs`** : 12px, inline with small labels.
* **`size-icon-sm`** : 16px, inline with body text.
* **`size-icon-md`** : 20px, default for buttons and inputs.
* **`size-icon-lg`** : 24px, section headers.
* **`size-icon-xl`** : 32px, empty states and feature callouts.

## Border Radius

* **`rounded-sm`** : Small elements.
* **`rounded-md`** : Buttons and inputs.
* **`rounded-lg`** : Cards.
* **`rounded-xl`** : Modals and panels.
* **`rounded-full`** : Pills and avatars.

## Border Width

* **`border-thin`** : Default border.
* **`border-regular`** : Slightly stronger border.
* **`border-thick`** : Emphasis, focus rings.

Use these instead of creating custom shadows, colors, or sizes.
