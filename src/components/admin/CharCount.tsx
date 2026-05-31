interface Props {
  value: string
  max: number
}

export function CharCount({ value, max }: Props) {
  const len = value.length
  const over = len > max
  return (
    <span className={`char-count${over ? ' char-count--over' : ''}`} aria-live="polite">
      {len}/{max}
    </span>
  )
}

interface LabelRowProps {
  label: string
  value: string
  max: number
  required?: boolean
}

export function LabelWithCount({ label, value, max, required }: LabelRowProps) {
  return (
    <span className="label-row">
      <span>
        {label}
        {required ? ' *' : ''}
      </span>
      <CharCount value={value} max={max} />
    </span>
  )
}
