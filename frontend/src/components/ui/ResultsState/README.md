# ResultsState

`ResultsState` shows a loading placeholder, an error, an empty message, or the results.

## Usage

```tsx
import { ResultsState } from "@/components/ui";

<ResultsState
	loading={loading}
	error={error}
	isEmpty={events.length === 0}
	emptyMessage="No events found."
	layout="grid"
	skeletonCount={6}
	skeletonClassName="h-48 w-full"
	onRetry={refetchEvents}
>
	<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{events.map((event) => (
			<EventCard key={event.id} event={event} />
		))}
	</div>
</ResultsState>;
```

The component checks `loading`, then `error`, then `isEmpty`. If none apply, it renders `children`.

Pass `onRetry` to show a **Please try again** button in the error alert. The callback should fetch the data again.

## Props

| Prop                | Type                          | Default               | Description                                                        |
| ------------------- | ----------------------------- | --------------------- | ------------------------------------------------------------------ |
| `loading`           | `boolean`                     | Required              | Shows the loading state.                                           |
| `error`             | `string \| null`              | —                     | Shows the message as the alert title.                              |
| `isEmpty`           | `boolean`                     | Required              | Shows the empty state.                                             |
| `children`          | `ReactNode`                   | Required              | Content to show when results are available.                        |
| `emptyMessage`      | `string`                      | `"No results found."` | Text shown in the empty state.                                     |
| `layout`            | `"block" \| "list" \| "grid"` | `"block"`             | Shows one skeleton, a vertical list, or a responsive grid.         |
| `skeletonCount`     | `number`                      | `3`                   | Number of skeletons in the list or grid.                           |
| `skeletonClassName` | `string`                      | —                     | Extra classes for each built-in skeleton.                          |
| `loadingFallback`   | `ReactNode`                   | —                     | Custom loading UI that takes priority over the built-in skeletons. |
| `onRetry`           | `() => void`                  | —                     | Called when the user presses **Please try again**.                 |

## Custom loading UI

Pass `loadingFallback` to use your own loading UI with any layout.

```tsx
<ResultsState
	loading={loading}
	isEmpty={events.length === 0}
	loadingFallback={<p role="status">Loading events…</p>}
>
	{eventCards}
</ResultsState>
```
