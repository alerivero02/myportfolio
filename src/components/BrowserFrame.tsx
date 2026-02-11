interface BrowserFrameProps {
  children: React.ReactNode
  url?: string
}

const BrowserFrame = ({ children, url }: BrowserFrameProps) => {
  return (
    <div className="rounded-lg overflow-hidden border border-card-border bg-[var(--color-bg-secondary)]">
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-card border-b border-[var(--color-separator)]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#28c840]" />
        </div>
        {url && (
          <div className="ml-3 sm:ml-4 flex-1 min-w-0">
            <div className="bg-background/60 rounded-md px-3 py-1 max-w-xs">
              <span className="text-[10px] sm:text-xs text-muted truncate block">{url}</span>
            </div>
          </div>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}

export default BrowserFrame
