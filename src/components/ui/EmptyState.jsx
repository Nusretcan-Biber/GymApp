function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center px-6 py-10 ${className}`}
    >
      {Icon && (
        <div className="mb-4 text-textsub">
          <Icon className="w-12 h-12" />
        </div>
      )}
      {title && <h3 className="text-lg font-semibold text-textmain">{title}</h3>}
      {description && (
        <p className="mt-1 text-sm text-textsub">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export default EmptyState
