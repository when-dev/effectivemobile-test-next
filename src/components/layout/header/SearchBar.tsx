'use client'

import { Input } from '@/components/ui/Input'

interface Props {
	value: string
	onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: Props) {
	return (
		<div>
			<Input
				value={value}
				onChange={e => onChange(e.target.value)}
				placeholder='Поиск фильмов...'
				aria-label='Поиск фильмов'
			/>
		</div>
	)
}
