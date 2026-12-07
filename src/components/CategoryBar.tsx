import { categories } from '../data'

type Props = {
  active: string
  onChange: (category: string) => void
}

export function CategoryBar({ active, onChange }: Props) {
  return (
    <div className="categories">
      <button type="button" className={!active ? 'on' : undefined} onClick={() => onChange('')}>
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={active === category ? 'on' : undefined}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
