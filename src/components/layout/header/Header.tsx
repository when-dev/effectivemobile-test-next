import { SearchBar } from './SearchBar'

interface Props {
	query: string
	onQueryChange: (value: string) => void
}

export function Header({ query, onQueryChange }: Props) {
	return (
		<header className='border-b border-neutral-200'>
			<div className='mx-auto max-w-5xl p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
				<h1 className='text-base font-semibold text-neutral-900'>
					Каталог фильмов
				</h1>
				<SearchBar value={query} onChange={onQueryChange} />
			</div>
		</header>
	)
}
