import { Movie } from './movie.model';

describe('Movie', () => {
  it('should create an object with the movie fields', () => {
    const movie: Movie = { title: 'Movie 1', genre: 'Genre 1', duration: 120, price: 100 };
    expect(movie).toBeTruthy();
    expect(movie.title).toBe('Movie 1');
  });
});
