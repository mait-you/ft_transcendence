export function calculateRemainingTickets(
	capacity: number | null,
	soldTickets: number,
): number | null {
	if (capacity === null) {
		return null;
	}
	return Math.max(capacity - soldTickets, 0);
}
