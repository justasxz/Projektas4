import type { QuestProject } from '../types'
import { PRODUCT_TYPE_LABELS } from '../data/projects'

export type ProjectFilters = {
  difficulty: QuestProject['difficulty'] | 'visi'
  productType: QuestProject['productType'] | 'visi'
  duration: QuestProject['duration'] | 'visi'
}

type Props = {
  value: ProjectFilters
  onChange: (next: ProjectFilters) => void
}

const difficulties: ProjectFilters['difficulty'][] = [
  'visi',
  'lengvas',
  'vidutinis',
  'sunkus',
]

const durations: ProjectFilters['duration'][] = [
  'visi',
  'iki savaitės',
  '1–3 savaitės',
  'ilgiau',
]

const productKeys = Object.keys(PRODUCT_TYPE_LABELS) as QuestProject['productType'][]

export function FilterBar({ value, onChange }: Props) {
  return (
    <div className="lab-card flex flex-col gap-3 p-4 md:flex-row md:items-end md:justify-between">
      <div className="grid flex-1 gap-3 sm:grid-cols-3">
        <label className="text-sm">
          <span className="lab-kicker mb-1.5 block">
            Sudėtingumas
          </span>
          <select
            className="lab-input cursor-pointer font-medium"
            value={value.difficulty}
            onChange={(e) =>
              onChange({
                ...value,
                difficulty: e.target.value as ProjectFilters['difficulty'],
              })
            }
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d === 'visi' ? 'Visi lygiai' : d}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="lab-kicker mb-1.5 block">
            Produkto tipas
          </span>
          <select
            className="lab-input cursor-pointer font-medium"
            value={value.productType}
            onChange={(e) =>
              onChange({
                ...value,
                productType: e.target
                  .value as ProjectFilters['productType'],
              })
            }
          >
            <option value="visi">Visi tipai</option>
            {productKeys.map((k) => (
              <option key={k} value={k}>
                {PRODUCT_TYPE_LABELS[k]}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="lab-kicker mb-1.5 block">
            Trukmė
          </span>
          <select
            className="lab-input cursor-pointer font-medium"
            value={value.duration}
            onChange={(e) =>
              onChange({
                ...value,
                duration: e.target.value as ProjectFilters['duration'],
              })
            }
          >
            {durations.map((d) => (
              <option key={d} value={d}>
                {d === 'visi' ? 'Visos trukmės' : d}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}
