# Button

A HeroUI Button wrapper with design system styles. [HeroUI Button documentation](https://heroui.com/en/docs/react/components/button)

## Usage

```tsx
import { Button } from "@/components/ui";
import { LuSearch } from "react-icons/lu";

<Button variant="outline" size="sm" radius="full" isIconOnly onClick={handleSearch}>
	<LuSearch />
</Button>;
```

## Props

| Prop         | Options or purpose                                                              | Default   |
| ------------ | ------------------------------------------------------------------------------- | --------- |
| `variant`    | `primary`, `secondary`, `tertiary`, `outline`, `ghost`, `danger`, `danger-soft` | `primary` |
| `size`       | `sm`, `md`, `lg`                                                                | `md`      |
| `radius`     | `sm`, `md`, `lg`, `full`                                                        | `lg`      |
| `fullWidth`  | Fills the available width                                                       | `false`   |
| `isIconOnly` | Fits a single icon                                                              | `false`   |
| `isDisabled` | Disables the button                                                             | `false`   |
| `isPending`  | Blocks activation while an action is loading                                    | `false`   |
| `type`       | `button`, `submit`, `reset`                                                     | `button`  |
| `render`     | Custom rendering function for the root element                                  | —         |

`outline` uses the primary border color. `tertiary` uses the default text color.
