# SearchField

Extends [HeroUI SearchField](https://heroui.com/en/docs/react/components/search-field) with design system variants, custom corner radii, and optional search and clear icons.

## Usage

```tsx
import { SearchField } from "@/components/ui";

<SearchField
	variant="primary"
	size="md"
	radius="lg"
	label="Search"
	placeholder="Search events..."
/>;
```

## Props

| Prop             | Options or purpose                          | Default            |
| ---------------- | ------------------------------------------- | ------------------ |
| `variant`        | `primary`, `secondary`, `tertiary`, `ghost` | `primary`          |
| `size`           | `sm`, `md`, `lg`                            | `md`               |
| `radius`         | `sm`, `md`, `lg`, `full`                    | `lg`               |
| `label`          | Label displayed above the search field      | —                  |
| `placeholder`    | Input placeholder text                      | —                  |
| `description`    | Helper text below the search field          | —                  |
| `errorMessage`   | Validation error message                    | —                  |
| `startIcon`      | Custom icon or `false` to hide              | HeroUI search icon |
| `clearIcon`      | Custom icon or `false` to hide              | HeroUI clear icon  |
| `clearAriaLabel` | Accessible label for the clear button       | `"Clear search"`   |
| `className`      | Adds CSS classes to the search field        | —                  |
