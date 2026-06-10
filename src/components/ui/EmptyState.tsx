interface EmptyStateProps {
  icon?: string
  title: string
  description?: string
  action?: { label: string; onClick: () => void }
}

export default function EmptyState({ icon = '✨', title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <span className="text-4xl mb-3 opacity-60">{icon}</span>
      <h3 className="font-serif text-lg text-warm-600 mb-1">{title}</h3>
      {description && <p className="text-xs text-warm-400 leading-relaxed max-w-[240px]">{description}</p>}
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 px-5 py-2 bg-rose-500 text-white text-xs font-medium rounded-full active:scale-95 transition-transform"
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
