# Chip

A HeroUI Chip wrapper with design system styles for labels, statuses, and categories. [HeroUI Chip documentation](https://heroui.com/en/docs/react/components/chip)

## Usage

```tsx
import { Chip } from "@/components/ui";
import { LuCircleCheck } from "react-icons/lu";

<Chip color="success" variant="outline" size="sm" radius="full">
	<LuCircleCheck />
	Published
</Chip>;
```

## Props

| Prop      | Options or purpose                                    | Default   |
| :-------- | :---------------------------------------------------- | :-------- |
| `variant` | `primary`, `secondary`, `tertiary`, `soft`, `outline` | `primary` |
| `size`    | `sm`, `md`, `lg`                                      | `md`      |
| `radius`  | `sm`, `md`, `lg`, `full`                              | `lg`      |
| `color`   | `primary`, `default`, `success`, `warning`, `danger`  | `primary` |
| `render`  | Custom render function for the root element           | —         |

The `primary` color maps to HeroUI’s `accent` color. The `outline` variant adds a border to the `soft` style.
