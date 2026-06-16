import { Check, ChevronRight, FileText, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ErrorState } from '../../../shared/components/primitives/ErrorState';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useChecks, useVehicles } from '../../../shared/hooks/useAppData';
import { useUiStore } from '../../../shared/stores/uiStore';
import { cn } from '../../../shared/utils/cn';

import type { HealthCheck, Vehicle } from '../../../shared/types/domain';

type HealthFilter = 'all' | 'compliance' | 'service' | 'reports';
type Tone = 'danger' | 'warning' | 'good';

const filters: { label: string; value: HealthFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Compliance', value: 'compliance' },
  { label: 'Service', value: 'service' },
  { label: 'Reports', value: 'reports' },
];

const countByFilter: Record<
  HealthFilter,
  { overdue: number; dueSoon: number; good: number }
> = {
  all: { overdue: 3, dueSoon: 4, good: 3 },
  compliance: { overdue: 2, dueSoon: 1, good: 2 },
  service: { overdue: 1, dueSoon: 3, good: 1 },
  reports: { overdue: 2, dueSoon: 1, good: 2 },
};

const contentByFilter: Record<
  Exclude<HealthFilter, 'reports'>,
  {
    allGood?: HealthItem[];
    dueSoon?: HealthItem[];
    overdue?: HealthItem[];
  }
> = {
  all: {
    overdue: [
      {
        title: 'Insurance',
        vehicle: 'Toyota Hilux',
        detail: 'Expired 3 days ago',
        tone: 'danger',
      },
      {
        title: 'License disk',
        vehicle: 'Honda Grace',
        detail: 'Expired yesterday',
        tone: 'danger',
      },
      {
        title: 'Wheel alignment',
        vehicle: 'Toyota Hilux',
        detail: 'Overdue by 2 weeks',
        tone: 'danger',
      },
    ],
    dueSoon: [
      {
        title: 'Tyre Pressure',
        vehicle: 'Toyota Hilux',
        detail: 'Due in 5 days',
        tone: 'warning',
      },
      {
        title: 'Engine service',
        vehicle: 'BMW',
        detail: 'Due in 12 days',
        tone: 'warning',
      },
      {
        title: 'Radio license',
        vehicle: 'Toyota Hilux',
        detail: 'Due in 18 days',
        tone: 'warning',
      },
      {
        title: 'Suspension check',
        vehicle: 'BMW',
        detail: 'Due in 21 days',
        tone: 'warning',
      },
    ],
  },
  compliance: {
    overdue: [
      {
        title: 'Insurance',
        vehicle: 'Toyota Hilux',
        detail: 'Expired 3 days ago',
        tone: 'danger',
      },
      {
        title: 'License disk',
        vehicle: 'Honda Grace',
        detail: 'Expired yesterday',
        tone: 'danger',
      },
    ],
    dueSoon: [
      {
        title: 'Radio license',
        vehicle: 'Toyota Hilux',
        detail: 'Due in 18 days',
        tone: 'warning',
      },
    ],
    allGood: [
      {
        title: 'Insurance',
        vehicle: 'Toyota Hilux',
        detail: 'Expired 3 days ago',
        tone: 'good',
      },
      {
        title: 'License disk',
        vehicle: 'Honda Grace',
        detail: 'Expired yesterday',
        tone: 'good',
      },
    ],
  },
  service: {
    overdue: [
      {
        title: 'Wheel alignment',
        vehicle: 'Toyota Hilux',
        detail: 'Overdue by 2 weeks',
        tone: 'danger',
      },
    ],
    dueSoon: [
      {
        title: 'Tyre Pressure',
        vehicle: 'Toyota Hilux',
        detail: 'Due in 5 days',
        tone: 'warning',
      },
      {
        title: 'Engine service',
        vehicle: 'BMW',
        detail: 'Due in 12 days',
        tone: 'warning',
      },
      {
        title: 'Suspension check',
        vehicle: 'BMW',
        detail: 'Due in 21 days',
        tone: 'warning',
      },
    ],
    allGood: [
      {
        title: 'Wheel alignment',
        vehicle: 'Toyota Hilux',
        detail: 'Checked recently',
        tone: 'good',
      },
    ],
  },
};

type HealthItem = {
  detail: string;
  title: string;
  tone: Tone;
  vehicle: string;
};

function HealthStatusBar() {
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

function ToneDot({ tone }: { tone: Tone }) {
  return (
    <span
      className={cn(
        'mt-[4px] grid size-[12px] shrink-0 place-items-center rounded-full text-[8px] font-bold text-surface',
        tone === 'danger' && 'bg-[#E73838]',
        tone === 'warning' && 'bg-[#EFA12C]',
        tone === 'good' && 'bg-[#57D534]',
      )}
    >
      {tone === 'good' ? <Check size={9} strokeWidth={3} /> : null}
    </span>
  );
}

function StatCard({
  label,
  tone,
  value,
}: {
  label: string;
  tone: Tone;
  value: number;
}) {
  return (
    <div className="rounded-[12px] bg-surface px-3 py-3 text-center shadow-[0_5px_16px_rgba(0,0,0,0.10)]">
      <p
        className={cn(
          'text-[22px] font-bold leading-none',
          tone === 'danger' && 'text-[#E73838]',
          tone === 'warning' && 'text-[#EFA12C]',
          tone === 'good' && 'text-[#57D534]',
        )}
      >
        {value}
      </p>
      <p className="mt-1 text-[12px] font-medium leading-none text-textPrimary">
        {label}
      </p>
    </div>
  );
}

function SectionCard({
  items,
  title,
  tone,
  checks,
}: {
  checks: HealthCheck[];
  items: HealthItem[];
  title: string;
  tone: Tone;
}) {
  return (
    <section className="rounded-[16px] bg-surface px-4 py-4 shadow-[0_5px_16px_rgba(0,0,0,0.12)]">
      <h2
        className={cn(
          'mb-2 text-[18px] font-bold leading-none',
          tone === 'danger' && 'text-[#E73838]',
          tone === 'warning' && 'text-[#EFA12C]',
          tone === 'good' && 'text-[#57D534]',
        )}
      >
        {title}
      </h2>
      {items.map((item, index) => {
        const check = checks[index % Math.max(checks.length, 1)];

        return (
          <Link
            key={`${title}-${item.title}-${item.vehicle}`}
            className="flex items-start gap-2 border-b border-[#E5E5E5] py-3 last:border-b-0"
            to={`/vehicles/${check?.vehicleId ?? 'veh-001'}/checks/${check?.id ?? 'chk-001'}`}
          >
            <ToneDot tone={item.tone} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-bold leading-tight text-textPrimary">
                {item.title} — {item.vehicle}
              </p>
              <p className="mt-1 text-[12px] font-medium leading-tight text-[#666666]">
                {item.detail}
              </p>
            </div>
            <ChevronRight
              aria-hidden
              className="mt-2 text-[#555555]"
              size={16}
              strokeWidth={2.2}
            />
          </Link>
        );
      })}
    </section>
  );
}

function FilterButton({
  active,
  label,
  value,
  onClick,
}: {
  active: boolean;
  label: string;
  value: HealthFilter;
  onClick: (value: HealthFilter) => void;
}) {
  const isReport = value === 'reports';

  return (
    <button
      aria-label={label}
      className={cn(
        'grid h-[34px] place-items-center rounded-[14px] border border-[#D7D7D7] bg-surface px-4 text-[14px] font-medium leading-none text-[#777777]',
        active && 'border-textPrimary text-textPrimary',
        isReport && 'w-[34px] px-0',
      )}
      type="button"
      onClick={() => onClick(value)}
    >
      {isReport ? <FileText size={18} strokeWidth={2.2} /> : label}
    </button>
  );
}

function ReportsView({ vehicles }: { vehicles: Vehicle[] }) {
  const counts = countByFilter.reports;
  const reports = [
    ['March 2026 report', 'Generated today · 3 vehicles'],
    ['May 2026 report', '1 May 2026 · 3 vehicles'],
    ['April 2026 report', '1 April 2026 · 2 vehicles'],
  ];

  return (
    <div className="grid gap-5">
      <section className="rounded-[16px] bg-surface p-4 shadow-[0_5px_16px_rgba(0,0,0,0.12)]">
        <p className="text-[13px] font-bold uppercase leading-none text-textPrimary">
          Fleet summary • March 2026
        </p>
        <h2 className="mt-2 text-[24px] font-bold leading-none text-textPrimary">
          {vehicles.length || 3} vehicles tracked
        </h2>
        <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-[12px] border border-[#D7D7D7]">
          <div className="px-2 py-3 text-center">
            <p className="text-[22px] font-bold leading-none text-[#E73838]">
              {counts.overdue}
            </p>
            <p className="mt-1 text-[12px] font-medium leading-none">Overdue</p>
          </div>
          <div className="border-x border-[#D7D7D7] px-2 py-3 text-center">
            <p className="text-[22px] font-bold leading-none text-[#EFA12C]">
              {counts.dueSoon}
            </p>
            <p className="mt-1 text-[12px] font-medium leading-none">
              Due soon
            </p>
          </div>
          <div className="px-2 py-3 text-center">
            <p className="text-[22px] font-bold leading-none text-[#57D534]">
              {counts.good}
            </p>
            <p className="mt-1 text-[12px] font-medium leading-none">
              All good
            </p>
          </div>
        </div>
      </section>

      <div>
        <h2 className="mb-3 text-[18px] font-bold leading-none">
          Monthly reports
        </h2>
        <section className="rounded-[16px] bg-surface px-4 py-3 shadow-[0_5px_16px_rgba(0,0,0,0.12)]">
          {reports.map(([title, detail]) => (
            <div
              key={title}
              className="flex items-center gap-3 border-b border-[#E5E5E5] py-3 last:border-b-0"
            >
              <span className="grid size-[34px] shrink-0 place-items-center rounded-[10px] border border-[#65D845] bg-[#B9F7A2]">
                <Check size={20} strokeWidth={2.4} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold leading-tight">
                  {title}
                </p>
                <p className="text-[12px] font-medium leading-tight text-[#666666]">
                  {detail}
                </p>
              </div>
              <button
                className="text-[12px] font-bold text-textPrimary"
                type="button"
              >
                View
              </button>
            </div>
          ))}
        </section>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          className="h-12 rounded-[10px] bg-primary text-[15px] font-bold text-textPrimary shadow-yellow"
          type="button"
        >
          Share latest report
        </button>
        <button
          className="h-12 rounded-[10px] border border-[#D7D7D7] bg-surface text-[15px] font-bold text-textPrimary"
          type="button"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default function HealthPage() {
  const { healthFilter, setHealthFilter } = useUiStore();
  const checksQuery = useChecks();
  const vehiclesQuery = useVehicles();
  const checks = checksQuery.data ?? [];
  const vehicles = vehiclesQuery.data ?? [];
  const counts = countByFilter[healthFilter];
  const groups =
    healthFilter === 'reports' ? null : contentByFilter[healthFilter];

  return (
    <main className="min-h-screen bg-[#F1F1F1] px-[18px] pb-[126px] pt-0 text-textPrimary">
      <HealthStatusBar />

      <header className="mb-8 mt-[78px] flex items-center gap-3">
        <Heart aria-hidden size={25} strokeWidth={2.2} />
        <h1 className="text-[22px] font-bold leading-none">Health</h1>
      </header>

      <div className="mb-4 grid grid-cols-[auto_auto_auto_34px] gap-3">
        {filters.map((filter) => (
          <FilterButton
            key={filter.value}
            active={healthFilter === filter.value}
            label={filter.label}
            value={filter.value}
            onClick={setHealthFilter}
          />
        ))}
      </div>

      {checksQuery.isLoading || vehiclesQuery.isLoading ? (
        <LoadingState label="Loading health" />
      ) : null}
      {checksQuery.error ? (
        <ErrorState message="Health checks could not be loaded." />
      ) : null}

      {healthFilter === 'reports' ? (
        <ReportsView vehicles={vehicles} />
      ) : (
        <>
          <div className="mb-7 grid grid-cols-3 gap-3">
            <StatCard label="Overdue" tone="danger" value={counts.overdue} />
            <StatCard label="Due soon" tone="warning" value={counts.dueSoon} />
            <StatCard label="All good" tone="good" value={counts.good} />
          </div>

          <div className="grid gap-6">
            {groups?.overdue ? (
              <SectionCard
                checks={checks}
                items={groups.overdue}
                title="Overdue"
                tone="danger"
              />
            ) : null}
            {groups?.dueSoon ? (
              <SectionCard
                checks={checks}
                items={groups.dueSoon}
                title="Due soon"
                tone="warning"
              />
            ) : null}
            {groups?.allGood ? (
              <SectionCard
                checks={checks}
                items={groups.allGood}
                title="All good"
                tone="good"
              />
            ) : null}
          </div>
        </>
      )}
    </main>
  );
}
