import { Car, CarFront, ClipboardCheck, Map, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

import { CheckRow } from '../../../shared/components/domain/CheckRow';
import { DealCard } from '../../../shared/components/domain/DealCard';
import { HealthSummaryCard } from '../../../shared/components/domain/HealthSummaryCard';
import { QuickActionCard } from '../../../shared/components/domain/QuickActionCard';
import { VehicleSummaryCard } from '../../../shared/components/domain/VehicleSummaryCard';
import { PageSection } from '../../../shared/components/layout/PageSection';
import { Screen } from '../../../shared/components/layout/Screen';
import { Button } from '../../../shared/components/primitives/Button';
import { EmptyState } from '../../../shared/components/primitives/EmptyState';
import { ErrorState } from '../../../shared/components/primitives/ErrorState';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import {
  useChecks,
  useDeals,
  useVehicles,
} from '../../../shared/hooks/useAppData';
import { useAuth } from '../../auth/authStore';

export default function HomePage() {
  const { user } = useAuth();
  const vehiclesQuery = useVehicles();
  const checksQuery = useChecks();
  const dealsQuery = useDeals();
  const vehicles = vehiclesQuery.data ?? [];
  const checks = checksQuery.data ?? [];
  const urgentChecks = checks
    .filter((check) => check.status === 'danger' || check.status === 'warning')
    .slice(0, 3);
  const homeVehicles = [] as typeof vehicles;

  if (
    vehiclesQuery.isLoading ||
    checksQuery.isLoading ||
    dealsQuery.isLoading
  ) {
    return (
      <Screen title="Home">
        <LoadingState label="Loading dashboard" />
      </Screen>
    );
  }

  if (vehiclesQuery.error || checksQuery.error || dealsQuery.error) {
    return (
      <Screen title="Home">
        <ErrorState message="Dashboard data could not be loaded." />
      </Screen>
    );
  }

  return (
    <Screen className="bg-surface px-6 pb-[126px] pt-0">
      {homeVehicles.length > 0 ? (
        <>
          <div className="mb-5">
            <p className="text-[14px] font-bold uppercase tracking-[0.02em] text-textSecondary">
              Good morning
            </p>
            <h1 className="mt-1 text-[32px] font-bold leading-tight text-textPrimary">
              {user?.name.split(' ')[0] ?? 'Tendai'}
            </h1>
          </div>
          <VehicleSummaryCard vehicle={homeVehicles[0]} />
        </>
      ) : (
        <div className="flex min-h-[500px] flex-col">
          <section className="pt-0">
            <p className="text-[14px] font-bold uppercase tracking-[0.02em] text-textSecondary">
              Good morning
            </p>
            <h1 className="mt-1 text-[32px] font-bold leading-tight text-textPrimary">
              Tendai
            </h1>
          </section>

          <section className="flex flex-1 flex-col items-center justify-center pb-7 pt-12 text-center">
            <CarFront
              aria-hidden
              className="text-[#9A9A9A]"
              size={132}
              strokeWidth={1.9}
            />
            <h2 className="mt-12 text-[24px] font-bold leading-tight text-textPrimary">
              No vehicles added
            </h2>
            <p className="mt-4 max-w-[290px] text-[19px] font-normal leading-[1.35] text-[#727272]">
              Add your first vehicle to start tracking maintenance and trips
            </p>
          </section>

          <Button className="mx-auto h-[56px] w-full rounded-[10px] bg-primary px-0 text-[20px] font-bold shadow-yellow">
            <Link className="inline-flex items-center gap-2" to="/vehicles/add">
              <Plus size={18} strokeWidth={3} /> Add a Vehicle
            </Link>
          </Button>
        </div>
      )}

      {homeVehicles.length > 0 ? (
        <>
          <PageSection title="Quick actions">
            <div className="grid grid-cols-2 gap-3">
              <QuickActionCard
                description="Add a tyre or compliance update"
                icon={<ClipboardCheck size={18} />}
                title="Log check"
                to="/health"
              />
              <QuickActionCard
                description="Estimate costs before you leave"
                icon={<Map size={18} />}
                title="Plan trip"
                to="/trips/plan"
              />
              <QuickActionCard
                description="Register another vehicle"
                icon={<Plus size={18} />}
                title="Add vehicle"
                to="/vehicles/add"
              />
              <QuickActionCard
                description="View all vehicles"
                icon={<Car size={18} />}
                title="Garage"
                to="/vehicles"
              />
            </div>
          </PageSection>

          <PageSection title="Urgent items">
            {urgentChecks.length > 0 ? (
              <div className="grid gap-3">
                {urgentChecks.map((check) => (
                  <CheckRow
                    key={check.id}
                    check={check}
                    vehicle={vehicles.find(
                      (vehicle) => vehicle.id === check.vehicleId,
                    )}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="Nothing urgent"
                description="All current checks are within a healthy range."
              />
            )}
          </PageSection>

          <PageSection title="Member deals">
            <div className="grid gap-3">
              {(dealsQuery.data ?? []).slice(0, 1).map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </div>
          </PageSection>

          <HealthSummaryCard checks={checks} />
        </>
      ) : null}
    </Screen>
  );
}
