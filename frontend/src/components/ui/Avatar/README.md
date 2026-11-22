# Avatar

A [HeroUI Avatar](https://heroui.com/en/docs/react/components/avatar) styled with the design system. It shows the profile image when available and falls back to a [Blobatar](https://blobatar.dev/) when the image is missing or fails to load. The same name generates the same Blobatar.

## Usage

```tsx
import { Avatar } from "@/components/ui";

<Avatar name="Enoki" src="/avatars/youssef.jpg" size="lg" outline />;
```

## Props

| Prop           | Options or purpose                                    | Default    |
| -------------- | ----------------------------------------------------- | ---------- |
| `name`         | Image alt text and Blobatar seed                      | `"avatar"` |
| `src`          | Profile image URL                                     | —          |
| `variant`      | Fallback style. `primary`, `secondary`, or `tertiary` | `primary`  |
| `size`         | `sm`, `md`, `lg`, or `xl`                             | `md`       |
| `radius`       | `sm`, `md`, `lg`, or `full`                           | `full`     |
| `outline`      | Adds a border around the avatar                       | `false`    |
| `animate`      | Animates the Blobatar `always` or on `hover`          | `hover`    |
| `followCursor` | Makes the Blobatar look toward the pointer            | `false`    |
| `className`    | Adds CSS classes to the avatar root                   | —          |
