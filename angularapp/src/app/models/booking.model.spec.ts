import { Booking } from './booking.model';

describe('Booking', () => {
  it('should create an object with the booking fields', () => {
    const booking: Booking = { movieId: 1, userId: 1, seatCount: 2, totalCost: 200 };
    expect(booking).toBeTruthy();
    expect(booking.totalCost).toBe(200);
  });
});
