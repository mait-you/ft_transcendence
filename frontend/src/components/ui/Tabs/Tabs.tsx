import type { ReactNode } from "react";
import { Tabs as HeroTabs, type TabsProps as HeroTabsProps } from "@heroui/react";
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
	extends Omit<HeroTabsProps, keyof TabsStyleProps | "children" | "className">, TabsStyleProps {
	items: TabItem[];
	showSeparator?: boolean;
	label?: string;
	className?: string;
}

export const Tabs = ({
	items,
	size,
	radius,
	variant,
	fitContent,
	iconOnly,
	showSeparator = false,
	label,
	className,
	...props
}: TabsProps) => {
	const { t } = useTranslation();
	const resolvedLabel = label ?? t("common.options");
	const styles = tabsStyles({ size, radius, variant, fitContent, iconOnly });

	return (
		<HeroTabs {...props} className={styles.base({ className })}>
			<HeroTabs.ListContainer className={styles.tabListContainer()}>
				<HeroTabs.List aria-label={resolvedLabel} className={styles.tabList()}>
					{items.map((item, index) => (
						<HeroTabs.Tab
							key={item.id}
							id={item.id}
							isDisabled={item.isDisabled}
							aria-label={item.ariaLabel}
							className={styles.tab({ className: item.className })}
						>
							{showSeparator && index > 0 && (
								<HeroTabs.Separator className={styles.separator()} />
							)}
							{item.label}
							<HeroTabs.Indicator className={styles.tabIndicator()} />
						</HeroTabs.Tab>
					))}
				</HeroTabs.List>
			</HeroTabs.ListContainer>
		</HeroTabs>
	);
};

export default Tabs;
