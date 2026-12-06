import { useState, type HTMLAttributes, type Key, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { type TabsStyleProps, tabsStyles } from "./tabsStyles";

export interface TabItem {
	id: string;
	label: ReactNode;
	isDisabled?: boolean;
	ariaLabel?: string;
	className?: string;
}

export interface TabsProps
	extends Omit<HTMLAttributes<HTMLDivElement>, "className" | "children">, TabsStyleProps {
	items: TabItem[];
	showSeparator?: boolean;
	label?: string;
	className?: string;
	disabledKeys?: Iterable<string>;
	selectedKey?: Key | null;
	defaultSelectedKey?: Key | null;
	onSelectionChange?: (key: Key) => void;
	isDisabled?: boolean;
	/** Renders router links instead of toggle buttons, for page navigation. */
	isNavigation?: boolean;
}

const normalizePath = (value: string) => value.toLowerCase().replace(/\/+$/, "") || "/";

const selectedSurface: Record<string, string> = {
	primary: "bg-surface-raised shadow-sm",
	secondary: "bg-surface-raised shadow-sm",
	tertiary: "bg-primary-secondary text-primary",
	ghost: "bg-surface-raised shadow-sm",
	default: "",
};

export const Tabs = ({
	items,
	size,
	radius,
	variant = "primary",
	fitContent,
	iconOnly,
	showSeparator = false,
	label,
	className,
	selectedKey,
	defaultSelectedKey,
	onSelectionChange,
	disabledKeys,
	isDisabled = false,
	isNavigation = false,
	"aria-labelledby": ariaLabelledBy,
	"aria-label": ariaLabel,
	...props
}: TabsProps) => {
	const disabled = new Set(disabledKeys ?? []);
	const firstEnabled =
		items.find((item) => !item.isDisabled && !disabled.has(item.id))?.id ?? null;
	const [uncontrolledKey, setUncontrolledKey] = useState<string | null>(
		(defaultSelectedKey as string | null | undefined) ?? firstEnabled,
	);
	const uncontrolledIsEnabled = items.some(
		(item) => item.id === uncontrolledKey && !item.isDisabled && !disabled.has(item.id),
	);
	const uncontrolled = uncontrolledIsEnabled ? uncontrolledKey : firstEnabled;
	const activeKey = selectedKey !== undefined ? selectedKey : uncontrolled;
	const { t } = useTranslation();
	const resolvedLabel = label ?? t("Tabs.options");
	const styles = tabsStyles({ size, radius, variant, fitContent, iconOnly });

	const itemClass = (item: TabItem, isSelected: boolean) =>
		`${styles.tab({ className: item.className })} ${
			isSelected ? (selectedSurface[variant ?? "primary"] ?? "") : ""
		}${
			(variant ?? "primary") === "default"
				? isSelected
					? " border-b-2 border-primary"
					: " border-b-2 border-transparent"
				: ""
		}`;

	return (
		<div
			role="group"
			data-orientation="horizontal"
			{...(ariaLabelledBy
				? { "aria-labelledby": ariaLabelledBy }
				: { "aria-label": ariaLabel ?? resolvedLabel })}
			className={styles.base({ className })}
			{...props}
		>
			<div className={`${styles.tabListContainer()} -m-1 max-w-full overflow-x-auto p-1`}>
				<div data-orientation="horizontal" className={styles.tabList()}>
					{items.map((item, index) => {
						const isSelected = isNavigation
							? normalizePath(String(activeKey ?? "")) === normalizePath(item.id)
							: activeKey === item.id;
						const isItemDisabled =
							isDisabled || item.isDisabled || disabled.has(item.id);
						const content = (
							<>
								{showSeparator && index > 0 && (
									<span className={styles.separator()} aria-hidden="true" />
								)}
								{item.label}
							</>
						);

						if (isNavigation && isItemDisabled) {
							return (
								<span
									key={item.id}
									aria-disabled="true"
									className={`${itemClass(item, isSelected)} opacity-50`}
								>
									{content}
								</span>
							);
						}

						if (isNavigation) {
							return (
								<Link
									key={item.id}
									to={item.id}
									onClick={(event) => {
										if (
											event.metaKey ||
											event.ctrlKey ||
											event.shiftKey ||
											event.altKey ||
											event.button !== 0 ||
											isSelected
										) {
											return;
										}
										if (selectedKey === undefined) {
											setUncontrolledKey(item.id);
										}
										onSelectionChange?.(item.id);
									}}
									aria-label={item.ariaLabel}
									aria-current={isSelected ? "page" : undefined}
									{...(isSelected ? { "data-selected": "true" } : {})}
									className={itemClass(item, isSelected)}
								>
									{content}
								</Link>
							);
						}

						return (
							<button
								key={item.id}
								type="button"
								aria-pressed={isSelected}
								aria-label={item.ariaLabel}
								disabled={isItemDisabled}
								{...(isSelected ? { "data-selected": "true" } : {})}
								onClick={() => {
									if (isSelected) {
										return;
									}
									if (selectedKey === undefined) {
										setUncontrolledKey(item.id);
									}
									onSelectionChange?.(item.id);
								}}
								className={itemClass(item, isSelected)}
							>
								{content}
							</button>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default Tabs;
