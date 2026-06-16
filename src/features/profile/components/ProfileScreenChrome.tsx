import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { cn } from '../../../shared/utils/cn';

import type { ReactNode } from 'react';

export function ProfileStatusBar() {
  return (
    <div className="-mx-[18px] flex h-[35px] items-center justify-between border-b border-[#E6E6E6] bg-surface px-[30px] text-[14px] font-bold leading-none text-textPrimary">
      <span>9:41</span>
      <span className="flex items-center gap-1.5 text-[12px] leading-none">
        <span className="tracking-[0.12em]">•••</span>
        <span>▲</span>
      </span>
    </div>
  );
}

export function ProfileScreen({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <main
      className={cn(
        'min-h-screen bg-[#F1F1F1] px-[18px] pb-8 pt-0 text-textPrimary',
        className,
      )}
    >
      <ProfileStatusBar />
      {children}
    </main>
  );
}

export function ProfilePanel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        'rounded-[16px] bg-surface p-4 shadow-[0_5px_16px_rgba(0,0,0,0.12)]',
        className,
      )}
    >
      {children}
    </section>
  );
}

export function ProfileBackButton({ className }: { className?: string }) {
  const navigate = useNavigate();

  return (
    <button
      aria-label="Go back"
      className={cn(
        'grid size-[30px] place-items-center rounded-full bg-primary text-textPrimary shadow-yellow',
        className,
      )}
      type="button"
      onClick={() => navigate(-1)}
    >
      <ChevronLeft size={20} strokeWidth={2.8} />
    </button>
  );
}

export function ProfileToggle({ enabled }: { enabled?: boolean }) {
  return (
    <span
      className={cn(
        'relative block h-[24px] w-[46px] rounded-full',
        enabled ? 'bg-primary shadow-yellow' : 'bg-[#9A9A9A]',
      )}
    >
      <span
        className={cn(
          'absolute top-[3px] size-[18px] rounded-full bg-textPrimary transition',
          enabled ? 'right-[3px]' : 'left-[3px] bg-surface',
        )}
      />
    </span>
  );
}
