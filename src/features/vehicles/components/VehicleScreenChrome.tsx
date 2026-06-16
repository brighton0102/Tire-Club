import { ArrowLeft, MoreHorizontal } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import { cn } from '../../../shared/utils/cn';

import type { Status, Vehicle } from '../../../shared/types/domain';
import type { ReactNode } from 'react';

type VehicleChromeProps = {
  children: ReactNode;
  className?: string;
};

export function VehicleChrome({ children, className }: VehicleChromeProps) {
  return (
    <main
      className={cn(
        'min-h-screen bg-[#F1F1F1] px-[14px] pb-[126px] pt-0 text-textPrimary',
        className,
      )}
    >
      <VehicleStatusBar />
      {children}
    </main>
  );
}

export function VehicleStatusBar() {
  return (
    <div className="-mx-[14px] flex h-[35px] items-center justify-between border-b border-[#E6E6E6] bg-surface px-[22px] text-[12px] font-bold leading-none text-textPrimary">
      <span>9:41</span>
      <span className="flex items-center gap-1.5 text-[11px] leading-none">
        <span className="tracking-[0.12em]">•••</span>
        <span>▲</span>
      </span>
    </div>
  );
}

type VehicleHeaderProps = {
  vehicle: Vehicle;
  status?: Status;
};

export function VehicleHeader({ status, vehicle }: VehicleHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="mb-7 pt-[48px]">
      <div className="flex items-start justify-between gap-3">
        <button
          aria-label="Go back"
          className="mt-1 grid size-5 place-items-center"
          type="button"
          onClick={() => navigate('/vehicles')}
        >
          <ArrowLeft size={20} strokeWidth={2.2} />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[18px] font-bold leading-tight">
            {vehicle.name}
          </h1>
          <p className="mt-1 text-[14px] font-medium uppercase leading-none text-[#7A7A7A]">
            {vehicle.registration}
          </p>
        </div>
        <Link
          aria-label="Edit vehicle"
          className="mt-1 grid size-6 place-items-center"
          to={`/vehicles/${vehicle.id}/edit`}
        >
          <MoreHorizontal size={22} strokeWidth={3} />
        </Link>
      </div>
      <div className="mt-2 flex justify-end">
        <StatusBadge status={status ?? vehicle.status} />
      </div>
    </header>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const isGood = status === 'good';

  return (
    <span
      className={cn(
        'inline-flex h-[22px] items-center gap-2 rounded-full border px-2.5 text-[12px] font-bold leading-none text-textPrimary',
        isGood
          ? 'border-[#65D845] bg-[#B9F7A2]'
          : 'border-[#F04E4E] bg-[#FFDADA]',
      )}
    >
      <span
        className={cn(
          'size-[10px] rounded-full',
          isGood ? 'bg-[#6FE83E]' : 'bg-[#F04E4E]',
        )}
      />
      {isGood ? 'All Good' : 'Attention Required'}
    </span>
  );
}

type VehicleTabsProps<T extends string> = {
  active: T;
  items: { label: string; value: T }[];
  onChange: (value: T) => void;
};

export function VehicleTabs<T extends string>({
  active,
  items,
  onChange,
}: VehicleTabsProps<T>) {
  return (
    <div className="-mx-[14px] mb-4 flex border-b border-[#D8D8D8] bg-[#F1F1F1] px-[20px]">
      {items.map((item) => {
        const isActive = item.value === active;

        return (
          <button
            key={item.value}
            className={cn(
              'relative h-[36px] flex-1 text-[12px] font-medium leading-none text-[#333333]',
              isActive && 'font-bold text-textPrimary',
            )}
            type="button"
            onClick={() => onChange(item.value)}
          >
            {item.label}
            {isActive ? (
              <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-primary" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function VehiclePanel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        'rounded-[12px] bg-surface p-4 shadow-[0_5px_16px_rgba(0,0,0,0.13)]',
        className,
      )}
    >
      {children}
    </section>
  );
}

export function MiniStat({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="rounded-[8px] bg-[#DEDEDE] px-3 py-2">
      <p className="text-[12px] font-medium leading-none text-[#555555]">
        {label}
      </p>
      <p className="mt-1 text-[14px] font-bold leading-none text-textPrimary">
        {value}
      </p>
    </div>
  );
}

export function CircleDot({ tone }: { tone: 'danger' | 'good' | 'warning' }) {
  return (
    <span
      className={cn(
        'mt-[3px] grid size-[10px] shrink-0 place-items-center rounded-full text-[8px] font-bold text-surface',
        tone === 'danger' && 'bg-[#F04E4E]',
        tone === 'good' && 'bg-[#6FE83E]',
        tone === 'warning' && 'bg-[#F2A43A]',
      )}
    />
  );
}
