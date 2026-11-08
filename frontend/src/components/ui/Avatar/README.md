# Avatar

A HeroUI Avatar wrapper with design system styles and an optional online indicator. [HeroUI Avatar documentation](https://heroui.com/en/docs/react/components/avatar)

## Usage

```tsx
import { Avatar } from "@/components/ui";

<Avatar
	name="youssef enoki"
	src="/avatars/mohamed.jpg"
	variant="secondary"
	size="lg"
	radius="md"
	isOnline
/>;
```

## Props

| Prop       | Options or purpose                            | Default   |
| ---------- | --------------------------------------------- | --------- |
| `name`     | Used for image alt text and fallback initials | —         |
| `src`      | Profile image URL                             | —         |
| `variant`  | `primary`, `secondary`, `tertiary`            | `primary` |
| `size`     | `sm`, `md`, `lg`, `xl`                        | `md`      |
| `radius`   | `sm`, `md`, `lg`, `full`                      | `full`    |
| `isOnline` | Shows a green dot at the bottom right         | `false`   |

If the image is unavailable, the avatar shows the user’s initials. If no initials are available, it shows a person icon.
