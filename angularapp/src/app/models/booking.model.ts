// what we send when booking (BookingService turns it into the shape spring wants)
export interface Booking {
  bookingId?: number;
  userId?: number;
  movieId: number;
  seatCount?: number;
  totalCost: number;
  // extra (optional) - filled by the backend
  status?: string;
  bookingDate?: string;
}
