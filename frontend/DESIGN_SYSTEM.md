# Design System

Our design system is in `src/index.css`.

It gives us common colors, fonts, sizes, radius, shadows, and layout rules.

**Always use the design system when building UI.**

## Colors

Use colors based on what they mean:

* **`primary-*`** : Main actions and brand.
* **`accent-*`** : Extra highlights.
* **`success-*`** : Success messages.
* **`warning-*`** : Warnings.
* **`danger-*`** : Errors and delete actions.
* **`info-*`** : Information.
* **`surface-*`** : Backgrounds, text, and borders.
* **`dark-*`** : Dark mode.

## Fonts

* **`font-sans`** : Normal text.
* **`font-display`** : Big headings.
* **`font-mono`** : Code and technical text.

## Text Sizes

Use the existing sizes:

* **`text-xs`**
* **`text-sm`**
* **`text-base`**
* **`text-lg`**
* **`text-xl`**
* **`text-2xl`**
* **`text-3xl`**
* **`text-4xl`**
* **`text-5xl`**

## Border Radius

* **`rounded-sm`** : Small elements.
* **`rounded-md`** : Buttons and inputs.
* **`rounded-lg`** : Cards.
* **`rounded-xl`** : Large cards and containers.
* **`rounded-2xl`** : Large visual elements.
* **`rounded-full`** : Pills and circles.

## Shadows

* **`shadow-card`** : Normal cards.
* **`shadow-card-hover`** : Card hover state.
* **`shadow-modal`** : Modals and dialogs.
* **`shadow-glow`** : Special visual emphasis.

Use these instead of creating custom shadows.

## Layout

* **`container-7xl`** : Maximum content width of `80rem`.
* **`xs`** : Breakpoint at `30rem`, for small phones.
* **`3xl`** : Breakpoint at `120rem`, for ultra-wide screens..
