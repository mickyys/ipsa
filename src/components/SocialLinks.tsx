import Icon from "./Icon";
import { SITE } from "@/lib/site";

export default function SocialLinks({ className = "", showHandle = false, compact = false }: { className?: string; showHandle?: boolean; compact?: boolean }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {SITE.social.map((s) => (
        <li key={s.href}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className={`flex items-center gap-2 transition hover:text-[#ffc928] ${showHandle && !compact ? "rounded-full border border-white/20 px-3.5 py-2 text-[12px] font-semibold hover:border-[#ffc928]" : ""}`}
          >
            <Icon name={s.icon} className="size-4" />
            {(showHandle || compact) && <span>{s.short}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
