import { Movie } from '@/lib/types'
import { MovieCard } from './MovieCard'

type Props = {
	movies: Movie[]
	onMovieClick: (movie: Movie) => void
}

export function MovieGrid({ movies, onMovieClick }: Props) {
	return (
		<section
			className='
        grid gap-4
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
      '
		>
			{movies.map(movie => (
				<MovieCard
					key={movie.id}
					movie={movie}
					onClick={() => onMovieClick(movie)}
				/>
			))}
		</section>
	)
}
