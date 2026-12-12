import { useSidebarOptional } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

export default function AppLogo() {
    const sidebar = useSidebarOptional();
    const compact = !sidebar?.isMobile && sidebar?.state === 'collapsed';
    return (
        <span
            className={cn('flex items-center gap-2.5 text-[17px] font-bold tracking-[-.045em]', compact && 'justify-center')}
            aria-label={compact ? 'NebulaCMS' : undefined}
        >
            {sidebar && (
                <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7 shrink-0">
                    <path fill="#3258e8" d="M2 6 9 2v20l-7 4zM19 6l7-4v20l-7 4z" />
                    <path fill="#758eff" d="M9 2l10 15v9L9 11z" />
                    <path fill="#223ea5" d="M9 11l4 6-4-2zm10 6-4-6 4 2z" />
                </svg>
            )}
            {!compact && (
                <span>
                    Nebula<span className="font-medium">CMS</span>
                </span>
            )}
        </span>
    );
}
