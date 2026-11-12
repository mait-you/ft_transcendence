import {
	SearchField as HeroSearchField,
	Label,
	Description,
	FieldError,
	type SearchFieldProps as HeroSearchFieldProps,
} from "@heroui/react";
import { useTranslation } from "react-i18next";

import { searchFieldStyles, type SearchFieldStyleProps } from "./searchFieldStyles";

import type { ReactNode } from "react";

export interface SearchFieldProps
	extends
		Omit<HeroSearchFieldProps, keyof SearchFieldStyleProps | "children" | "className">,
		SearchFieldStyleProps {
	label?: string;
	placeholder?: string;
	description?: string;
	errorMessage?: string;
	startIcon?: ReactNode;
	clearIcon?: ReactNode;
	clearAriaLabel?: string;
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
	clearAriaLabel,
	className,
	...props
}: SearchFieldProps) => {
	const { t } = useTranslation();
	const styles = searchFieldStyles({ variant, radius });
	const resolvedClearAriaLabel =
		clearAriaLabel ?? t("common.clearSearch", { defaultValue: "Clear search" });

	return (
		<HeroSearchField
			aria-label={props["aria-label"] ?? (!label ? placeholder : undefined)}
			{...props}
			className={styles.base({ className })}
		>
			{label && <Label>{label}</Label>}

			<HeroSearchField.Group className={styles.group()}>
				{startIcon && (
					<HeroSearchField.SearchIcon className={styles.searchIcon()}>
						{startIcon === true ? undefined : startIcon}
					</HeroSearchField.SearchIcon>
				)}

				<HeroSearchField.Input placeholder={placeholder} className={styles.input()} />

				{clearIcon && (
					<HeroSearchField.ClearButton
						aria-label={resolvedClearAriaLabel}
						className={styles.clearButton()}
					>
						{clearIcon === true ? undefined : clearIcon}
					</HeroSearchField.ClearButton>
				)}
			</HeroSearchField.Group>

			{description && <Description>{description}</Description>}
			{errorMessage && <FieldError>{errorMessage}</FieldError>}
		</HeroSearchField>
	);
};
