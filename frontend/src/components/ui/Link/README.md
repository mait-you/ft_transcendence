# Link

A HeroUI Link wrapper with custom design system variants and an optional icon for navigation. [HeroUI Link documentation](https://heroui.com/en/docs/react/components/link)

## Usage

```tsx
import { Link } from "@/components/ui";

<Link href="/events" variant="primary" showIcon>
	Explore Events
</Link>;
```

## Props

| Prop         | Options or purpose                 | Default   |
| :----------- | :--------------------------------- | :-------- |
| `variant`    | `primary`, `secondary`, `tertiary` | `primary` |
| `showIcon`   | Show the link icon (`boolean`)     | `false`   |
| `href`       | Destination URL                    | —         |
| `isDisabled` | Disable link interaction           | `false`   |
| `target`     | `_self`, `_blank`, etc.            | `_self`   |
