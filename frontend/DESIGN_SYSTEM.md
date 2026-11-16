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

## 2. Team Member Checklist & Best Practices

| ✅ DO                                                            | ❌ DON'T                                                                      |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Import the 10 primitives from `@/components/ui`.                 | Don't import from internal subfolders (e.g. `@/components/ui/Button/Button`). |
| Use `bg-surface`, `bg-primary`, `bg-primary-secondary`.          | Don't use `bg-white`, `bg-gray-100`, or arbitrary hex codes.                  |
| Use `text-default`, `text-secondary`, `text-primary`.            | Don't use `text-black` or `text-slate-900`.                                   |
| Use `border-thin border-default`.                                | Don't use generic `border border-gray-200`.                                   |
| Use `size-4` (16px), `size-5` (20px), `size-6` (24px) for icons. | Don't use uncompiled `size-icon-*` classes.                                   |
