import { Tabs as HeroTabs, type TabsProps as HeroTabsProps } from "@heroui/react";
import { tabsStyles, type TabsVariants } from "./tabsStyles";

import type { ReactNode } from "react";

export interface TabItem {
	id: string;
	label: ReactNode;
	icon?: ReactNode;
	isDisabled?: boolean;
	ariaLabel?: string;
}

export interface TabsProps extends Omit<HeroTabsProps, "children" | "variant" | "className"> {
	items: TabItem[];
	size?: TabsVariants["size"];
	radius?: TabsVariants["radius"];
	variant?: TabsVariants["variant"];
	fullWidth?: boolean;
	showSeparator?: boolean;
	label?: string;
	className?: string;
}

export const Tabs = ({
	items,
	size,
	radius,
	variant,
	fullWidth,
	showSeparator = false,
	label = "Options",
	className,
	...props
}: TabsProps) => {
	const styles = tabsStyles({ size, radius, fullWidth, variant });

	return (
		<HeroTabs {...props} className={styles.base({ className })}>
			<HeroTabs.ListContainer className={styles.tabListContainer()}>
				<HeroTabs.List aria-label={label}>
					{items.map((item, index) => (
						<HeroTabs.Tab
							key={item.id}
							id={item.id}
							isDisabled={item.isDisabled}
							aria-label={item.ariaLabel}
							className={styles.tab()}
						>
							{showSeparator && index > 0 && <HeroTabs.Separator />}

							{item.icon}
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
