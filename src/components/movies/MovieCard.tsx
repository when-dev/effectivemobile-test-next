import { Movie } from '@/lib/types'

type Props = {
	movie: Movie
	onClick: () => void
}

export function MovieCard({ movie, onClick }: Props) {
	return (
		<article
			className='cursor-pointer rounded-lg border border-neutral-200 bg-white p-3
      transition hover:border-neutral-300'
			onClick={onClick}
		>
			<div className='aspect-square w-full rounded-md bg-neutral-100' />

			<div className='mt-3'>
				<h3 className='line-clamp-1 text-sm font-semibold text-neutral-900'>
					{movie.title}
				</h3>
				<p className='mt-1 text-xs text-neutral-500'>{movie.year}</p>
			</div>
		</article>
	)
}
