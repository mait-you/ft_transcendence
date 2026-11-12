# Tabs

A [HeroUI Tabs](https://heroui.com/en/docs/react/components/tabs) wrapper with design system styles, custom sizes, and support for text or icon tabs.

## Usage

```tsx
import { Tabs } from "@/components/ui";
import { LuMoon, LuSun } from "react-icons/lu";

<Tabs
	label="Theme"
	size="sm"
	radius="full"
	fitContent
	iconOnly
	defaultSelectedKey="light"
	items={[
		{ id: "light", label: <LuSun />, ariaLabel: "Light theme" },
		{ id: "dark", label: <LuMoon />, ariaLabel: "Dark theme" },
	]}
/>;
```

## Props

| Prop                 | Options or purpose                                     | Default   |
| -------------------- | ------------------------------------------------------ | --------- |
| `items`              | Array of tabs with an `id` and a `label`               | Required  |
| `variant`            | `primary`, `secondary`, `tertiary`, `default`, `ghost` | `primary` |
| `size`               | `sm`, `md`, `lg`                                       | `md`      |
| `radius`             | `sm`, `md`, `lg`, `full`                               | `md`      |
| `fitContent`         | Fits the tab bar and each tab to their content         | `false`   |
| `iconOnly`           | Applies a square aspect ratio and removes side padding | `false`   |
| `showSeparator`      | Shows separators between tabs                          | `false`   |
| `label`              | Accessible label for the tab list                      | `Options` |
| `defaultSelectedKey` | Initially selected tab in uncontrolled mode            | —         |
| `selectedKey`        | Selected tab in controlled mode                        | —         |
| `onSelectionChange`  | Called with the selected tab’s key                     | —         |
| `className`          | Adds CSS classes to the root                           | —         |
