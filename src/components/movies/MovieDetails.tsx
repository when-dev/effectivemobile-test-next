'use client'

import { useEffect, useRef } from 'react'
import { Star } from 'lucide-react'
import { Movie } from '@/lib/types'
import { useOutsideClick } from '@/hooks/useOutsideClick'
import { Modal } from '@/components/ui/Modal'

interface Props {
	movie: Movie | null
	onClose: () => void
}

export function MovieDetails({ movie, onClose }: Props) {
	const { ref, isOpen, setIsOpen } = useOutsideClick<HTMLDivElement>(false)
	const prevIsOpenRef = useRef(false)

	useEffect(() => {
		if (!movie) return
		setIsOpen(true)
	}, [movie, setIsOpen])

	useEffect(() => {
		const wasOpen = prevIsOpenRef.current
		prevIsOpenRef.current = isOpen

		if (!movie) return
		if (wasOpen && !isOpen) {
			onClose()
		}
	}, [isOpen, movie, onClose])

	if (!movie) return null

	return (
		<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} ref={ref}>
			<div className='flex flex-col gap-4 sm:flex-row'>
				<div className='w-full sm:w-40'>
					<div className='h-44 w-full rounded-lg bg-neutral-100 sm:h-52' />
				</div>

				<div className='flex min-w-0 flex-1 flex-col'>
					<h2 className='text-lg font-semibold text-neutral-900'>
						{movie.title}
					</h2>

					<p className='mt-1 text-sm text-neutral-600'>{movie.year}</p>

					<div className='mt-2 flex items-center gap-2'>
						{movie.genre.map(g => (
							<span
								key={g}
								className='inline-flex items-center rounded-lg border border-neutral-200	bg-neutral-50 px-3 py-1 text-md sm:text-sm font-medium text-neutral-600'
							>
								{g}
							</span>
						))}
					</div>

					<p className='mt-3 text-sm leading-relaxed text-neutral-700 line-clamp-4'>
						{movie.description}
					</p>

					<div className='mt-8 flex items-end justify-end'>
						<div className='flex items-center gap-2 rounded-lg bg-neutral-100 px-3 py-1 text-sm text-neutral-700'>
							<Star className='h-4 w-4 fill-amber-300 text-amber-300' />
							<span className='font-medium'>{movie.rating}</span>
						</div>
					</div>
				</div>
			</div>
		</Modal>
	)
}
