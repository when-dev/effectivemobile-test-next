import { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'
import { Search } from 'lucide-react'

type Props = InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: Props) {
	return (
		<div className='relative w-full'>
			<input
				{...props}
				type='text'
				className={cn(
					'w-full rounded-md border border-neutral-200 bg-white px-3 py-2 pr-10 outline-none focus:border-neutral-400 text-base sm:text-sm',
					className
				)}
			/>
			<Search className='lucide lucide-search pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400' />
		</div>
	)
}
