# Alert

Extends [HeroUI Alert](https://heroui.com/en/docs/react/components/alert) with design system variants, custom corner radii, and an optional close button.

## Usage

```tsx
import { Alert } from "@/components/ui";

<Alert variant="success" radius="md" title="Profile updated">
	Your changes were saved.
</Alert>;
```

## Props

| Prop        | Options or purpose                                                 | Default            |
| ----------- | ------------------------------------------------------------------ | ------------------ |
| `variant`   | `primary`, `secondary`, `tertiary`, `success`, `warning`, `danger` | `primary`          |
| `radius`    | `sm`, `md`, `lg`, `full`                                           | `lg`               |
| `title`     | Heading shown above the message                                    | —                  |
| `children`  | Message shown inside the alert                                     | —                  |
| `icon`      | Custom icon for the alert                                          | HeroUI status icon |
| `onClose`   | Shows a close button and calls this function when pressed          | —                  |
| `className` | Adds CSS classes to the alert                                      | —                  |

When `onClose` is provided, the parent component controls when the alert is removed.
