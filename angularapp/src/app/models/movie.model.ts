// shape of a movie, same fields as the Movie entity in spring
export interface Movie {
  movieId?: number;   // ? = optional, a new movie doesn't have an id yet
  title: string;
  genre: string;
  duration: number;
  price: number;
  // extra (optional) - backend needs it to check seats when booking
  availableSeats?: number;
}
