import { useQuery } from "@tanstack/react-query";

import { fetchOrganizerTickets } from "@/services/ticketService";

export const useOrganizerTickets = () => {
	const {
		data: tickets = [],
		isFetching,
		isPending,
		isError,
		refetch,
	} = useQuery({
		queryKey: ["organizer-tickets"],
		queryFn: fetchOrganizerTickets,
	});

	const ticketsSold = tickets.filter((ticket) => ticket.status !== "cancelled").length;

	return { ticketsSold, loading: isPending || (isFetching && isError), error: isError, refetch };
};

export default useOrganizerTickets;
