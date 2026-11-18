# Avatar

A HeroUI Avatar wrapper with design system styles and an optional online indicator. Shows the user's image when `src` is set, and falls back to a [Blobatar](https://blobatar.dev/) generated from `name` when the image is missing or fails to load. [HeroUI Avatar documentation](https://heroui.com/en/docs/react/components/avatar)

## Usage

```tsx
import { Avatar } from "@/components/ui";

// Uploaded image
<Avatar name="youssef enoki" src="/avatars/youssef.jpg" size="lg" isOnline />

// No image: Blobatar generated from the name (same name, same Blobatar)
<Avatar name="youssef enoki" variant="secondary" radius="md" />

// Outline
<Avatar name="youssef enoki" src="/avatars/youssef.jpg" outline />
```

## Props

| Prop       | Options or purpose                               | Default   |
| ---------- | ------------------------------------------------ | --------- |
| `name`     | Image alt text and Blobatar seed                 | —         |
| `src`      | Profile image URL                                | —         |
| `variant`  | `primary`, `secondary`, `tertiary` (fallback bg) | `primary` |
| `size`     | `sm`, `md`, `lg`, `xl`                           | `md`      |
| `radius`   | `sm`, `md`, `lg`, `full`                         | `full`    |
| `outline`  | Shows a border around the Avatar                 | `false`   |
| `isOnline` | Shows a green dot at the bottom right            | `false`   |
