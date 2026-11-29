/**
 * Pure function: calculates late-return fine.
 * @param dueDate   - When the book was due
 * @param returnDate - When the book was actually returned
 * @param ratePerDay - Fine amount charged per overdue day (default 50)
 * @returns Fine amount (0 if returned on time or early)
 */
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number = 50,
): number {
  // Normalise to midnight so partial days don't skew the result
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);

  const returned = new Date(returnDate);
  returned.setHours(0, 0, 0, 0);

  const msPerDay = 1000 * 60 * 60 * 24;
  const diffDays = Math.floor((returned.getTime() - due.getTime()) / msPerDay);

  if (diffDays <= 0) {
    return 0;
  }

  return diffDays * ratePerDay;
}
