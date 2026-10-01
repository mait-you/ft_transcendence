import { createContext, useContext, useId } from "react";

const FieldContext = createContext(null);

const useFieldContext = () => {
	return useContext(FieldContext);
};

const useFieldControl = (props = {}) => {
	const field = useFieldContext();
	if (!field) return props;

	const { id, describedBy, invalid, required } = field;

	return {
		id,
		"aria-describedby": describedBy || undefined,
		"aria-invalid": invalid,
		"aria-required": required,
		required,
		...props,
	};
};

const Field = ({ children, label, hint, error, required }) => {
	const id = useId();

	const hintId = hint ? `${id}-hint` : undefined;
	const errorId = error ? `${id}-error` : undefined;
	const describedBy = [hintId, errorId].filter(Boolean).join(" ");
	const invalid = Boolean(error);

	return (
		<FieldContext.Provider
			value={{ id, label, hint, error, required, hintId, errorId, describedBy, invalid }}
		>
			<div className="flex flex-col gap-1">
				{label && <label htmlFor={id}>{label}</label>}

				{children}

				{hint && <p id={hintId}>{hint}</p>}
				{error && <p id={errorId}>{error}</p>}
			</div>
		</FieldContext.Provider>
	);
};

export { useFieldContext, useFieldControl };
export default Field;
