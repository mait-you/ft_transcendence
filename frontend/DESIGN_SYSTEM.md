# Eventra Design System

Welcome to the **Eventra Design System**! This guide is for all frontend team members to ensure consistent, accessible, and maintainable UI across the application.

> [!TIP]
> **Interactive Catalog**: Explore live examples, visual swatches, and test all components in your browser at:  
> 🔗 **http://localhost:5173/design-system**

---

## Quick Start: The Golden Rules

1. **Import from `@/components/ui`**: All 10 reusable UI primitives are exported from a single location:
    ```tsx
    import {
    	Alert,
    	Avatar,
    	Breadcrumbs,
    	Button,
    	Chip,
    	Link,
    	Pagination,
    	ResultsState,
    	SearchField,
    	Tabs,
    } from "@/components/ui";
    ```
2. **Never hardcode arbitrary colors**: Do **not** use `text-white`, `bg-[#123456]`, or raw Tailwind palette colors like `bg-blue-600`. Always use our semantic tokens (`bg-surface`, `bg-primary`, `text-default`, `text-secondary`, `border-default`, etc.).
3. **Never build custom buttons or interactive tabs from scratch**: Use the shared components. They handle focus rings, active states, disabled logic, touch interactions, and accessibility attributes.
4. **Use `react-icons/lu` with standard size utilities**: Pair Lucide icons with standard size classes (`size-4` for 16px, `size-5` for 20px, `size-6` for 24px).

---

## 1. Design Tokens Reference

Tokens are defined in `frontend/src/styles/` (`tokens.css`, `themes.css`, and `utilities.css`) and map directly to Tailwind utility classes.

### Colors & Surfaces

Always choose colors based on their **semantic role**:

| Token Category          | Tailwind Utility Prefix                    | Available Classes                                                                                                                                                    | Recommended Purpose                                          |
| ----------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **Surfaces**            | `bg-surface*`                              | `bg-surface`, `bg-surface-sunken`, `bg-surface-raised`, `bg-surface-overlay`, `bg-surface-hovered`, `bg-surface-raised-hovered`                                      | App canvas, card backgrounds, dropdown panels, raised modals |
| **Primary Brand**       | `bg-primary*`                              | `bg-primary`, `bg-primary-hovered`, `bg-primary-pressed`, `bg-primary-secondary`, `bg-primary-secondary-hovered`                                                     | Primary CTA buttons, brand badges, active tab indicators     |
| **Neutral Backgrounds** | `bg-neutral*`                              | `bg-neutral`, `bg-neutral-bold`, `bg-neutral-secondary-hovered`, `bg-neutral-secondary-pressed`                                                                      | Neutral button fills, subtle chips                           |
| **Status Backgrounds**  | `bg-success*`, `bg-warning*`, `bg-danger*` | `bg-success`, `bg-success-secondary`, `bg-warning`, `bg-warning-secondary`, `bg-danger`, `bg-danger-secondary`                                                       | Alert containers, status badges, destructive action buttons  |
| **Form Backgrounds**    | `bg-input*`, `bg-disabled`, `bg-blanket`   | `bg-input`, `bg-input-hovered`, `bg-disabled`, `bg-blanket`                                                                                                          | Input surfaces, disabled controls, modal overlay blankets    |
| **Text & Icons**        | `text-*`                                   | `text-default`, `text-secondary`, `text-tertiary`, `text-disabled`, `text-primary`, `text-success`, `text-warning`, `text-danger`, `text-on-bold`, `text-on-warning` | Typography hierarchy and icon fills                          |
| **Icon Utilities**      | `text-icon-*`                              | `text-icon`, `text-icon-secondary`, `text-icon-disabled`, `text-icon-primary`, `text-icon-success`, `text-icon-warning`, `text-icon-danger`, `text-icon-on-bold`     | Dedicated icon color tokens matching text semantics          |
| **Borders**             | `border-*`                                 | `border-default`, `border-secondary`, `border-input`, `border-disabled`, `border-focused`, `border-primary`, `border-success`, `border-warning`, `border-danger`     | Dividers, card outlines, form controls                       |

### Typography

```html
<!-- Font Families -->
<h1 className="font-display">Display Headings (Sora)</h1>
<p className="font-sans">Body and UI Copy (Inter)</p>
<code className="font-mono">Code / Badges / Numbers (IBM Plex Mono)</code>
```

- **Sizes**: `text-xs` (12px), `text-sm` (14px), `text-md` (16px), `text-lg` (18px), `text-xl` (20px), `text-2xl` (24px), `text-3xl` (30px), `text-4xl` (36px), `text-5xl` (48px), `text-6xl` (60px).
- **Weights**: `font-normal` (400), `font-medium` (500), `font-semibold` (600), `font-bold` (700).

### Borders & Radius

- **Border Widths**:
    - `border-thin`: `1px` (Default borders for cards, inputs, and dividers).
    - `border-thick`: `2px` (Accent outlines, badges, or callouts).
- **Border Radius**:
    - `rounded-xs`: `2px`
    - `rounded-sm`: `4px`
    - `rounded-md`: `8px` (Buttons and form inputs).
    - `rounded-lg`: `12px` (Cards, dialogs, and sections).
    - `rounded-xl`: `16px` (Modals and dropdown popovers).
    - `rounded-2xl`: `24px`
    - `rounded-full`: `9999px` (Pills, avatars, and status dots).

### Layout Containers

- `max-w-compact`: `30rem` (480px - forms, auth cards).
- `max-w-content`: `48rem` (768px - articles, single-column content).
- `max-w-page`: `80rem` (1280px - main layout container).

---

## 2. Shared Component APIs (`@/components/ui`)

### Alert

Banner for feedback, errors, success notifications, and guidance notes.

```tsx
import { Alert } from "@/components/ui";

<Alert variant="success" radius="md" title="Reservation Confirmed" onClose={() => {}}>
	Your tickets have been sent to your email.
</Alert>;
```

| Prop        | Type                                                                           | Default            | Description                          |
| ----------- | ------------------------------------------------------------------------------ | ------------------ | ------------------------------------ |
| `variant`   | `'primary' \| 'secondary' \| 'tertiary' \| 'success' \| 'warning' \| 'danger'` | `'primary'`        | Visual style and default status icon |
| `radius`    | `'sm' \| 'md' \| 'lg' \| 'full'`                                               | `'lg'`             | Corner radius                        |
| `title`     | `string`                                                                       | —                  | Bold header above the message        |
| `icon`      | `ReactNode \| boolean`                                                         | HeroUI status icon | Custom icon, or `false` to hide      |
| `onClose`   | `() => void`                                                                   | —                  | Shows a dismiss button when provided |
| `className` | `string`                                                                       | —                  | Extra CSS classes                    |

---

### Avatar

User profile picture with fallback initials, scaled fallback icon, and RTL-aware online indicator.

```tsx
import { Avatar } from "@/components/ui";

<Avatar name="Sarah Connor" src="/avatars/sarah.jpg" size="lg" isOnline />;
```

| Prop       | Type                                     | Default     | Description                                             |
| ---------- | ---------------------------------------- | ----------- | ------------------------------------------------------- |
| `name`     | `string`                                 | —           | User's full name (for alt text and initials fallback)   |
| `src`      | `string`                                 | —           | Image URL                                               |
| `size`     | `'sm' \| 'md' \| 'lg' \| 'xl'`           | `'md'`      | Dimensions (`sm`=32px, `md`=40px, `lg`=48px, `xl`=64px) |
| `variant`  | `'primary' \| 'secondary' \| 'tertiary'` | `'primary'` | Fallback surface coloring                               |
| `radius`   | `'sm' \| 'md' \| 'lg' \| 'full'`         | `'full'`    | Corner radius                                           |
| `isOnline` | `boolean`                                | `false`     | Shows a status badge on the trailing edge (RTL-aware)   |

---

### Breadcrumbs

Hierarchical trail with mirrored separator chevrons in RTL.

```tsx
import { Breadcrumbs } from "@/components/ui";

<Breadcrumbs
	items={[
		{ id: "home", label: "Home", href: "/" },
		{ id: "events", label: "Events", href: "/events" },
		{ id: "detail", label: "Tech Summit" },
	]}
/>;
```

| Prop         | Type                                                     | Default                | Description                        |
| ------------ | -------------------------------------------------------- | ---------------------- | ---------------------------------- |
| `items`      | `Array<{ id: string; label: ReactNode; href?: string }>` | Required               | List of breadcrumb links           |
| `variant`    | `'primary' \| 'secondary'`                               | `'primary'`            | Separator coloring                 |
| `separator`  | `ReactNode`                                              | Chevron (RTL-mirrored) | Custom separator character or icon |
| `isDisabled` | `boolean`                                                | `false`                | Disables navigation on items       |

---

### Button

Universal interactive action button wrapping HeroUI Button.

```tsx
import { Button } from "@/components/ui";
import { LuPlus } from "react-icons/lu";

<Button variant="primary" size="md" onPress={handleSubmit}>
	<LuPlus className="size-4" />
	Create Event
</Button>;
```

| Prop                  | Type                                                                                                          | Default     | Description                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------- |
| `variant`             | `'primary' \| 'secondary' \| 'tertiary' \| 'outline' \| 'ghost' \| 'ghost-soft' \| 'danger' \| 'danger-soft'` | `'primary'` | Visual style                                    |
| `size`                | `'sm' \| 'md' \| 'lg'`                                                                                        | `'md'`      | Height, padding, and font size                  |
| `radius`              | `'sm' \| 'md' \| 'lg' \| 'full'`                                                                              | `'lg'`      | Corner radius                                   |
| `fullWidth`           | `boolean`                                                                                                     | `false`     | Expands to full container width                 |
| `isIconOnly`          | `boolean`                                                                                                     | `false`     | Square aspect ratio for standalone icon buttons |
| `isDisabled`          | `boolean`                                                                                                     | `false`     | Disables user interaction                       |
| `isPending`           | `boolean`                                                                                                     | `false`     | Shows spinner and blocks activation             |
| `type`                | `'button' \| 'submit' \| 'reset'`                                                                             | `'button'`  | Native button type                              |
| `onClick` / `onPress` | `(e: any) => void`                                                                                            | —           | Press / click handler                           |

---

### Chip

Compact badge for categories, event statuses, and filters.

```tsx
import { Chip } from "@/components/ui";

<Chip color="success" variant="soft" size="sm">
	Published
</Chip>;
```

| Prop      | Type                                                            | Default     | Description       |
| --------- | --------------------------------------------------------------- | ----------- | ----------------- |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'soft' \| 'outline'` | `'primary'` | Visual fill style |
| `color`   | `'primary' \| 'default' \| 'success' \| 'warning' \| 'danger'`  | `'primary'` | Color scheme      |
| `size`    | `'sm' \| 'md' \| 'lg'`                                          | `'md'`      | Dimensions        |
| `radius`  | `'sm' \| 'md' \| 'lg' \| 'full'`                                | `'lg'`      | Corner radius     |

---

### Link

Accessible navigation links with semantic color variants and opt-in external link icon.

```tsx
import { Link } from "@/components/ui";

<Link href="/events" variant="primary">
	Browse Events
</Link>

<Link href="https://example.com" showIcon target="_blank" rel="noopener noreferrer">
	External Documentation
</Link>
```

| Prop         | Type                                     | Default     | Description                            |
| ------------ | ---------------------------------------- | ----------- | -------------------------------------- |
| `variant`    | `'primary' \| 'secondary' \| 'tertiary'` | `'primary'` | Link text color                        |
| `showIcon`   | `boolean`                                | `false`     | Appends an external navigation icon    |
| `href`       | `string`                                 | —           | Destination URL                        |
| `isDisabled` | `boolean`                                | `false`     | Disables interaction                   |
| `target`     | `string`                                 | —           | Standard anchor target (e.g. `_blank`) |

---

### Pagination

Complete pagination control with size options, radius tokens, and automatic ellipses.

```tsx
import { Pagination } from "@/components/ui";

<Pagination
	page={page}
	totalPages={10}
	onPageChange={setPage}
	size="md"
	radius="full"
	variant="primary"
/>;
```

| Prop                | Type                                                | Default                       | Description                                    |
| ------------------- | --------------------------------------------------- | ----------------------------- | ---------------------------------------------- |
| `page`              | `number`                                            | Required                      | Current page index (1-based)                   |
| `totalPages`        | `number`                                            | Required                      | Total available pages                          |
| `onPageChange`      | `(page: number) => void`                            | Required                      | Callback when page is selected                 |
| `size`              | `'sm' \| 'md' \| 'lg'`                              | `'md'`                        | Button sizing scale                            |
| `radius`            | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'`            | `'full'`                      | Corner radius                                  |
| `variant`           | `'primary' \| 'secondary' \| 'tertiary' \| 'ghost'` | `'primary'`                   | Active page indicator style                    |
| `icons`             | `boolean`                                           | `true`                        | Displays Previous and Next navigation chevrons |
| `previous` / `next` | `ReactNode`                                         | Localized "Previous" / "Next" | Custom button content                          |

---

### ResultsState

Unified state handler for loading skeletons, errors with retry, empty states, and results.

```tsx
import { ResultsState } from "@/components/ui";

<ResultsState
	loading={loading}
	error={error ? { message: "Failed to load events" } : null}
	isEmpty={events.length === 0}
	emptyMessage="No events found matching your criteria."
	layout="grid"
	skeletonCount={6}
	onRetry={refetch}
>
	<div className="grid gap-4 sm:grid-cols-3">
		{events.map((event) => (
			<EventCard key={event.id} event={event} />
		))}
	</div>
</ResultsState>;
```

| Prop                | Type                          | Default                       | Description                              |
| ------------------- | ----------------------------- | ----------------------------- | ---------------------------------------- |
| `loading`           | `boolean`                     | Required                      | Triggers skeleton loading view           |
| `error`             | `{ message: string } \| null` | —                             | Shows error alert with title             |
| `isEmpty`           | `boolean`                     | Required                      | Shows empty state card                   |
| `children`          | `ReactNode`                   | Required                      | Rendered when results are available      |
| `emptyMessage`      | `string`                      | Localized "No results found." | Custom text for empty state              |
| `layout`            | `'block' \| 'list' \| 'grid'` | `'block'`                     | Skeleton layout mode                     |
| `skeletonCount`     | `number`                      | `3`                           | Number of skeletons rendered             |
| `skeletonClassName` | `string`                      | —                             | Additional CSS classes for skeletons     |
| `loadingFallback`   | `ReactNode`                   | —                             | Custom loading component                 |
| `onRetry`           | `() => void`                  | —                             | Adds a "Try again" button to error alert |

---

### SearchField

Specialized search input with search icon, clear button, and accessible labeling.

```tsx
import { SearchField } from "@/components/ui";

<SearchField
	label="Search Events"
	placeholder="Search by title, location..."
	value={query}
	onChange={setQuery}
	variant="primary"
	radius="lg"
/>;
```

| Prop             | Type                                                | Default                  | Description                           |
| ---------------- | --------------------------------------------------- | ------------------------ | ------------------------------------- |
| `variant`        | `'primary' \| 'secondary' \| 'tertiary' \| 'ghost'` | `'primary'`              | Visual style                          |
| `radius`         | `'sm' \| 'md' \| 'lg' \| 'full'`                    | `'lg'`                   | Corner radius                         |
| `label`          | `string`                                            | —                        | Accessible label above input          |
| `placeholder`    | `string`                                            | —                        | Input placeholder text                |
| `description`    | `string`                                            | —                        | Helper text below input               |
| `errorMessage`   | `string`                                            | —                        | Validation error text                 |
| `startIcon`      | `ReactNode \| boolean`                              | HeroUI search icon       | Custom search icon or `false` to hide |
| `clearIcon`      | `ReactNode \| boolean`                              | HeroUI clear icon        | Custom clear icon or `false` to hide  |
| `clearAriaLabel` | `string`                                            | Localized "Clear search" | Accessible label for clear button     |

---

### Tabs

Segmented controller and navigation bar supporting text and icon tabs.

```tsx
import { Tabs } from "@/components/ui";

<Tabs
	items={[
		{ id: "all", label: "All" },
		{ id: "active", label: "Active" },
		{ id: "past", label: "Past" },
	]}
	selectedKey={filter}
	onSelectionChange={(key) => setFilter(String(key))}
	variant="primary"
/>;
```

| Prop                 | Type                                                                                                    | Default             | Description                            |
| -------------------- | ------------------------------------------------------------------------------------------------------- | ------------------- | -------------------------------------- |
| `items`              | `Array<{ id: string; label: ReactNode; isDisabled?: boolean; ariaLabel?: string; className?: string }>` | Required            | List of tabs                           |
| `variant`            | `'primary' \| 'secondary' \| 'tertiary' \| 'default' \| 'ghost'`                                        | `'primary'`         | Visual style (`default` for navbar)    |
| `size`               | `'sm' \| 'md' \| 'lg'`                                                                                  | `'md'`              | Height and text sizing                 |
| `radius`             | `'sm' \| 'md' \| 'lg' \| 'full'`                                                                        | `'md'`              | Corner radius                          |
| `fitContent`         | `boolean`                                                                                               | `false`             | Shrinks tablist to fit content width   |
| `iconOnly`           | `boolean`                                                                                               | `false`             | Applies 1:1 aspect ratio for icon tabs |
| `showSeparator`      | `boolean`                                                                                               | `false`             | Shows divider lines between tabs       |
| `label`              | `string`                                                                                                | Localized "Options" | Accessible label for the tablist       |
| `selectedKey`        | `Key`                                                                                                   | —                   | Controlled active tab ID               |
| `defaultSelectedKey` | `Key`                                                                                                   | —                   | Uncontrolled active tab ID             |
| `onSelectionChange`  | `(key: Key) => void`                                                                                    | —                   | Selection callback                     |

---

## 3. Raw HeroUI Primitives (`@heroui/react`)

Form inputs and complex overlays that do not require custom wrappers are imported directly from `@heroui/react` and styled using our semantic design tokens:

- **Form Controls**: `TextField`, `Input`, `TextArea`, `Label`, `Description`, `FieldError`
- **Dialogs & Overlays**: `Modal`, `Dropdown`, `Separator`, `Kbd`

```tsx
import { TextField, Input, TextArea, Label, Description, FieldError, Modal } from "@heroui/react";

<TextField isRequired className="flex flex-col gap-1.5">
	<Label className="text-sm font-medium text-default">Email Address</Label>
	<Input type="email" placeholder="you@example.com" />
	<Description className="text-xs text-secondary">We will not share your email.</Description>
</TextField>;
```

---

## 4. Team Member Checklist & Best Practices

| ✅ DO                                                                    | ❌ DON'T                                                                      |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Import the 10 primitives from `@/components/ui`.                         | Don't import from internal subfolders (e.g. `@/components/ui/Button/Button`). |
| Use `bg-surface`, `bg-primary`, `bg-primary-secondary`.                  | Don't use `bg-white`, `bg-gray-100`, or arbitrary hex codes.                  |
| Use `text-default`, `text-secondary`, `text-primary`.                    | Don't use `text-black` or `text-slate-900`.                                   |
| Use `border-thin border-default`.                                        | Don't use generic `border border-gray-200`.                                   |
| Use `size-4` (16px), `size-5` (20px), `size-6` (24px) for icons.         | Don't use uncompiled `size-icon-*` classes.                                   |
| Use `Link` from `@/components/ui` or React Router `Link` for navigation. | Never wrap a `<Button>` inside an anchor or `<Link>`.                         |
| Keep `<Tabs>` and form controls outside of `<Dropdown.Item>`.            | Never nest interactive buttons or tablists inside menu items.                 |
