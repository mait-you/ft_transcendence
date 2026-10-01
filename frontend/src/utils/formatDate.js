const formatDate = (date) => {
	return new Date(date).toLocaleString("en-MA", {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
	});
};

export default formatDate;
