import { ArrowRight, ChevronRight, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { ErrorState } from '../../../shared/components/primitives/ErrorState';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import {
  useTrips,
  useVehicle,
  useVehicleChecks,
} from '../../../shared/hooks/useAppData';
import {
  CircleDot,
  MiniStat,
  VehicleChrome,
  VehicleHeader,
  VehiclePanel,
  VehicleTabs,
} from '../components/VehicleScreenChrome';

import type { HealthCheck, Trip } from '../../../shared/types/domain';

type VehicleSection = 'checks' | 'compliance' | 'trips' | 'reports';

const tabs: { label: string; value: VehicleSection }[] = [
  { label: 'Checks', value: 'checks' },
  { label: 'Compliance', value: 'compliance' },
  { label: 'Trips', value: 'trips' },
  { label: 'Reports', value: 'reports' },
];

const checkGroups = [
  {
    title: 'Tyres & Wheels',
    items: [
      {
        title: 'Wheel Alignment & Balancing',
        tone: 'danger' as const,
        last: 'Last Check: 14 Feb, 2026',
        next: 'Next Check: 9 May, 2026',
      },
      {
        title: 'Suspension',
        tone: 'warning' as const,
        last: 'Last Check: 14 Feb, 2026',
        next: 'Next Check: 12 May, 2026',
      },
      {
        title: 'Tyre Pressure',
        tone: 'good' as const,
        last: 'Last Check: 14 Feb, 2026',
        next: 'Next Check: 12 May, 2026',
      },
    ],
  },
  {
    title: 'Vehicle Maintenance',
    items: [
      {
        title: 'Engine service',
        tone: 'danger' as const,
        last: 'Last Check: 14 Feb, 2026',
        next: 'Next Check: 9 May, 2026',
      },
      {
        title: 'Wipers',
        tone: 'warning' as const,
        last: 'Last Check: 14 Feb, 2026',
        next: 'Next Check: 12 May, 2026',
      },
      {
        title: 'Battery',
        tone: 'good' as const,
        last: 'Last Check: 14 Feb, 2026',
        next: 'Next Check: 12 May, 2026',
      },
    ],
  },
];

function formatDistance(value: number) {
  return value.toLocaleString('en-US').replaceAll(',', ' ');
}

function CheckItem({
  checkId,
  item,
  vehicleId,
}: {
  checkId?: string;
  item: (typeof checkGroups)[number]['items'][number];
  vehicleId: string;
}) {
  return (
    <Link
      className="flex items-start gap-2 border-b border-[#E5E5E5] py-3 last:border-b-0"
      to={`/vehicles/${vehicleId}/checks/${checkId ?? 'chk-001'}`}
    >
      <CircleDot tone={item.tone} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-bold leading-tight text-textPrimary">
          {item.title}
        </p>
        <p className="mt-1 text-[12px] font-medium leading-tight text-[#666666]">
          {item.last}
        </p>
        <p className="text-[12px] font-medium leading-tight text-[#666666]">
          Next Check:{' '}
          <span className="font-bold text-textPrimary">
            {item.next.replace('Next Check: ', '')}
          </span>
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
}

function ChecksView({
  checks,
  vehicleId,
}: {
  checks: HealthCheck[];
  vehicleId: string;
}) {
  return (
    <div className="grid gap-3">
      {checkGroups.map((group, groupIndex) => (
        <VehiclePanel key={group.title} className="px-4 py-3">
          <h2 className="mb-1 text-[18px] font-bold leading-tight">
            {group.title}
          </h2>
          {group.items.map((item, itemIndex) => (
            <CheckItem
              key={item.title}
              checkId={checks[(groupIndex + itemIndex) % checks.length]?.id}
              item={item}
              vehicleId={vehicleId}
            />
          ))}
        </VehiclePanel>
      ))}
    </div>
  );
}

function ComplianceView({
  checks,
  vehicleId,
}: {
  checks: HealthCheck[];
  vehicleId: string;
}) {
  const compliance = [
    {
      title: 'Radio Licence',
      detail: 'Expired: Jan 1, 2026',
      state: 'Expired',
      tone: 'danger' as const,
    },
    {
      title: 'Car Insurance',
      detail: 'Expires: Jul 26, 2026',
      state: 'Valid',
      tone: 'good' as const,
    },
    {
      title: 'Government License Disk',
      detail: 'Expired: Aug 17, 2026',
      state: 'Valid',
      tone: 'good' as const,
    },
  ];

  return (
    <VehiclePanel className="px-4 py-3">
      <h2 className="mb-2 text-[18px] font-bold leading-tight">Compliance</h2>
      {compliance.map((item, index) => (
        <Link
          key={item.title}
          className="flex items-start gap-2 border-b border-[#E5E5E5] py-3 last:border-b-0"
          to={`/vehicles/${vehicleId}/checks/${checks[index % checks.length]?.id ?? 'chk-001'}`}
        >
          <CircleDot tone={item.tone} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-bold leading-tight text-textPrimary">
              {item.title} &bull;{' '}
              <span
                className={
                  item.tone === 'danger' ? 'text-[#E22E2E]' : 'text-[#21A318]'
                }
              >
                {item.state}
              </span>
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
      ))}
    </VehiclePanel>
  );
}

function TripsView({ trips }: { trips: Trip[] }) {
  const totalDistance = trips.reduce((sum, trip) => sum + trip.distanceKm, 0);
  const totalFuel = trips.reduce((sum, trip) => sum + trip.estimatedCost, 0);
  const avgTrip = trips.length ? Math.round(totalDistance / trips.length) : 0;

  return (
    <div className="grid gap-4">
      <VehiclePanel className="p-3.5">
        <h2 className="mb-3 text-[18px] font-bold leading-tight">
          All trips summary
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <MiniStat label="Total trips" value={trips.length || 12} />
          <MiniStat
            label="Total distance"
            value={`${formatDistance(totalDistance || 4320)} km`}
          />
          <MiniStat label="Total fuel" value={`$${totalFuel || 140.35}`} />
          <MiniStat label="Avg trip" value={`${avgTrip || 360} km`} />
        </div>
      </VehiclePanel>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[15px] font-bold leading-none">Recent trips</h2>
          <Link
            aria-label="Plan trip"
            className="grid size-[34px] place-items-center rounded-full bg-primary text-textPrimary shadow-yellow"
            to="/trips/plan"
          >
            <Plus size={22} strokeWidth={2.8} />
          </Link>
        </div>
        <VehiclePanel className="px-2.5 py-2">
          {(trips.length ? trips : []).slice(0, 5).map((trip) => (
            <Link
              key={trip.id}
              className="flex items-center gap-2 border-b border-[#E5E5E5] py-3 last:border-b-0"
              to={`/trips/${trip.id}`}
            >
              <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-[#6C6C6C] text-surface">
                <ArrowRight size={18} strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold leading-tight">
                  {trip.title.replace(' to ', ' → ')}
                </p>
                <p className="text-[12px] font-medium leading-tight text-[#666666]">
                  {trip.date} · ${trip.estimatedCost} fuel
                </p>
              </div>
              <p className="text-right text-[12px] font-bold leading-tight">
                {trip.distanceKm} km
                <br />
                <span className="font-medium text-[#666666]">
                  ${trip.actualCost ?? trip.estimatedCost} total
                </span>
              </p>
            </Link>
          ))}
          <Link
            className="mt-2 flex items-center justify-center gap-1 text-[12px] font-medium text-[#263BFF]"
            to="/trips"
          >
            View all trips <ChevronRight size={10} />
          </Link>
        </VehiclePanel>
      </div>
    </div>
  );
}

function ReportsView() {
  const alerts = [
    ['Radio Licence', 'Expired', 'Expired: Jan 1, 2025', 'danger'],
    ['Engine service', 'Overdue', 'Expires: Jul 26, 2025', 'danger'],
    ['Wheel alignment', 'Overdue', 'Expired: Aug 17, 2025', 'danger'],
    ['Suspension', 'Due soon', 'Expired: Aug 17, 2026', 'warning'],
    ['Wipers', 'Due soon', 'Expired: Aug 17, 2026', 'warning'],
  ] as const;

  return (
    <div className="grid gap-4">
      <VehiclePanel className="p-3">
        <p className="mb-2 text-[13px] font-bold leading-none">Health score</p>
        <div className="flex items-center gap-4">
          <div className="grid size-[46px] place-items-center rounded-full border-[3px] border-[#F04E4E] text-[15px] font-bold">
            21
          </div>
          <div>
            <p className="text-[15px] font-bold leading-none">
              Needs attention
            </p>
            <p className="mt-1 text-[12px] font-medium leading-none">
              3 items overdue · 2 due soon
            </p>
          </div>
        </div>
      </VehiclePanel>

      <VehiclePanel className="px-3 py-3">
        <h2 className="mb-3 text-[18px] font-bold leading-none">
          Active alerts
        </h2>
        {alerts.map(([title, state, date, tone]) => (
          <div
            key={title}
            className="flex gap-2 border-b border-[#E5E5E5] py-3 last:border-b-0"
          >
            <CircleDot tone={tone} />
            <div>
              <p className="text-[14px] font-bold leading-tight">
                {title} &bull;{' '}
                <span
                  className={
                    tone === 'danger' ? 'text-[#E22E2E]' : 'text-[#EFA33A]'
                  }
                >
                  {state}
                </span>
              </p>
              <p className="mt-1 text-[12px] font-medium leading-tight text-[#666666]">
                {date}
              </p>
            </div>
          </div>
        ))}
      </VehiclePanel>

      <VehiclePanel className="p-3">
        <h2 className="mb-2 text-[18px] font-bold leading-none">This month</h2>
        <div className="grid grid-cols-2 gap-2">
          <MiniStat label="Trips logged" value="3" />
          <MiniStat label="Distance" value="990km" />
        </div>
      </VehiclePanel>
    </div>
  );
}

export default function VehicleDetailPage() {
  const { vehicleId } = useParams();
  const [section, setSection] = useState<VehicleSection>('checks');
  const vehicleQuery = useVehicle(vehicleId);
  const checksQuery = useVehicleChecks(vehicleId);
  const tripsQuery = useTrips();
  const vehicleTrips = useMemo(
    () =>
      (tripsQuery.data ?? []).filter((trip) => trip.vehicleId === vehicleId),
    [tripsQuery.data, vehicleId],
  );
  const vehicle = vehicleQuery.data;

  if (vehicleQuery.isLoading) {
    return (
      <VehicleChrome>
        <LoadingState label="Loading vehicle" />
      </VehicleChrome>
    );
  }

  if (vehicleQuery.error || !vehicle) {
    return (
      <VehicleChrome>
        <ErrorState message="Vehicle could not be found." />
      </VehicleChrome>
    );
  }

  return (
    <VehicleChrome>
      <VehicleHeader vehicle={vehicle} />
      <VehicleTabs active={section} items={tabs} onChange={setSection} />

      {section === 'checks' ? (
        <ChecksView checks={checksQuery.data ?? []} vehicleId={vehicle.id} />
      ) : null}
      {section === 'compliance' ? (
        <ComplianceView
          checks={checksQuery.data ?? []}
          vehicleId={vehicle.id}
        />
      ) : null}
      {section === 'trips' ? <TripsView trips={vehicleTrips} /> : null}
      {section === 'reports' ? <ReportsView /> : null}
    </VehicleChrome>
  );
}
