'use client'

import { X } from 'lucide-react'
import { PropsWithChildren, RefObject } from 'react'

interface Props extends PropsWithChildren {
	isOpen: boolean
	onClose: () => void
	ref: RefObject<HTMLDivElement | null>
}

export function Modal({ isOpen, onClose, children, ref }: Props) {
	if (!isOpen) {
		return null
	}

	return (
		<div
			className='h-screen w-screen flex justify-center items-center bg-black/15 fixed top-0 left-0 z-10 fadeIn'
			onClick={onClose}
		>
			<div
				ref={ref}
				onClick={e => e.stopPropagation()}
				className='bg-white p-5 rounded-3xl shadow w-sm relative'
			>
				<button
					onClick={onClose}
					className='size-7.5 bg-zinc-200 hover:rotate-45 transition-all rounded-full flex justify-center items-center absolute top-3 right-3 p-1.5 cursor-pointer'
				>
					<X className='text-zinc-600' />
				</button>
				{children}
			</div>
		</div>
	)
}
