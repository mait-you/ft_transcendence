import {
	SearchField as HeroSearchField,
	Label,
	Description,
	FieldError,
	type SearchFieldProps as HeroSearchFieldProps,
} from "@heroui/react";

import {
	searchFieldStyles,
	type SearchFieldVariant,
	type SearchFieldRadius,
} from "./searchFieldStyles";

import type { ReactNode } from "react";

export interface SearchFieldProps extends Omit<
	HeroSearchFieldProps,
	"children" | "variant" | "className"
> {
	variant?: SearchFieldVariant;
	radius?: SearchFieldRadius;
	label?: string;
	placeholder?: string;
	description?: string;
	errorMessage?: string;
	startIcon?: ReactNode;
	clearIcon?: ReactNode;
	className?: string;
}

export const SearchField = ({
	variant,
	radius,
	label,
	placeholder,
	description,
	errorMessage,
	startIcon = true,
	clearIcon = true,
	className,
	...props
}: SearchFieldProps) => {
	const styles = searchFieldStyles({ variant, radius });

	return (
		<HeroSearchField {...props} className={styles.base({ className })}>
			{label && <Label>{label}</Label>}

			<HeroSearchField.Group className={styles.group()}>
				{startIcon && (
					<HeroSearchField.SearchIcon className={styles.searchIcon()}>
						{startIcon}
					</HeroSearchField.SearchIcon>
				)}

				<HeroSearchField.Input placeholder={placeholder} className={styles.input()} />

				{clearIcon && (
					<HeroSearchField.ClearButton className={styles.clearButton()}>
						{clearIcon}
					</HeroSearchField.ClearButton>
				)}
			</HeroSearchField.Group>

			{description && <Description>{description}</Description>}
			{errorMessage && <FieldError>{errorMessage}</FieldError>}
		</HeroSearchField>
	);
};
