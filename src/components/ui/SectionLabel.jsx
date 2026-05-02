import Badge from './Badge'

export default function SectionLabel({ children }) {
  return (
    <div className="flex justify-center mb-5">
      <Badge>
        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
        {children}
      </Badge>
    </div>
  )
}
