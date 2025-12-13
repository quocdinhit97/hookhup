export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Anthropic Orange Circle */}
        <circle cx="20" cy="20" r="18" fill="#d97757" opacity="0.1" />

        {/* Hook Icon - stylized using Anthropic brand colors */}
        <path
          d="M20 8C16.686 8 14 10.686 14 14V20C14 21.657 15.343 23 17 23C18.657 23 20 21.657 20 20V14C20 13.448 20.448 13 21 13C21.552 13 22 13.448 22 14V20C22 23.866 18.866 27 15 27H14"
          stroke="#d97757"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Connection dots - Anthropic Blue and Green */}
        <circle cx="26" cy="14" r="2" fill="#6a9bcc" />
        <circle cx="26" cy="26" r="2" fill="#788c5d" />

        {/* Connecting line - Anthropic Mid Gray */}
        <path
          d="M24 14L22 14M24 26L20 26"
          stroke="#b0aea5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col">
        <span className="text-2xl font-bold tracking-tight text-foreground">
          HookHub
        </span>
        <span className="text-xs tracking-wide text-muted">
          for Claude Code
        </span>
      </div>
    </div>
  );
}
