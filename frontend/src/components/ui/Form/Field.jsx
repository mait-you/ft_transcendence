const Field = ({ children, label, hint, error, required, className = "", ...props }) => {
	return (
		<div className={`flex flex-col gap-1.5 ${className}`} {...props}>
			{label && (
				<label className="text-sm font-medium text-text-default">
					{label}
					{required && <span className="ml-1 text-danger-500">*</span>}
				</label>
			)}

			{children}

			{hint && <p className="text-xs text-text-secondary">{hint}</p>}
			{error && <p className="text-xs text-danger-500">{error}</p>}
		</div>
	);
};

export default Field;
