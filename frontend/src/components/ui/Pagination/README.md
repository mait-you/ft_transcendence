# Pagination

A [HeroUI Pagination](https://heroui.com/en/docs/react/components/pagination) wrapper with design system styles, automatic ellipses, and customizable navigation labels.

## Usage

```tsx
import { useState } from "react";
import { Pagination } from "@/components/ui";

export function EventsPagination() {
	const [page, setPage] = useState(1);

	return (
		<Pagination
			page={page}
			totalPages={12}
			onPageChange={setPage}
			variant="secondary"
			size="sm"
			radius="full"
		/>
	);
}
```

## Props

| Prop           | Options or purpose                          | Default    |
| -------------- | ------------------------------------------- | ---------- |
| `page`         | Current page number, starting at `1`        | Required   |
| `totalPages`   | Total number of pages                       | Required   |
| `onPageChange` | Called with the requested page number       | Required   |
| `variant`      | `primary`, `secondary`, `tertiary`, `ghost` | `primary`  |
| `size`         | `sm`, `md`, `lg`                            | `md`       |
| `radius`       | `sm`, `md`, `lg`, `xl`, `full`              | `full`     |
| `icons`        | Shows the Previous and Next arrows          | `true`     |
| `previous`     | Content for the Previous button             | `Previous` |
| `next`         | Content for the Next button                 | `Next`     |
