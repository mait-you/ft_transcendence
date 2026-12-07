# Breadcrumbs

A [HeroUI Breadcrumbs](https://heroui.com/en/docs/react/components/breadcrumbs) wrapper that renders a navigation trail from an `items` array.

## Usage

```tsx
import { Breadcrumbs } from "@/components/ui";

<Breadcrumbs
	items={[
		{ id: "discover", label: "Discover", onPress: () => navigate("/") },
		{ id: "event", label: "Jazz Night" },
	]}
/>;
```

## Props

| Prop         | Options or purpose                                                                | Default   |
| ------------ | --------------------------------------------------------------------------------- | --------- |
| `items`      | Breadcrumb items with `id`, `label`, and optional `onPress`                       | Required  |
| `variant`    | `primary` colors the separator, `secondary` uses HeroUI’s default separator color | `primary` |
| `separator`  | Custom content between items, such as `"/"` or an icon                            | Chevron   |
| `className`  | Adds CSS classes to the root                                                      | —         |
| `isDisabled` | Disables all breadcrumb links                                                     | `false`   |
