const formatDate = (date) => {
	return new Date(date).toLocaleDateString("en-MA", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
};

export default formatDate;
