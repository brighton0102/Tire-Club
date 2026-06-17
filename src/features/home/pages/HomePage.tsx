import { CarFront, ChevronRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Screen } from '../../../shared/components/layout/Screen';
import { Button } from '../../../shared/components/primitives/Button';
import { vehicleService } from '../../../shared/services/dataServices';
import { useAuth } from '../../auth/authStore';

import type { Vehicle } from '../../../shared/types/domain';

function DealBanner() {
  return (
    <Link
      className="relative block h-[88px] overflow-hidden rounded-[16px] bg-[#464646] px-5 py-3 text-center text-surface shadow-[0_8px_18px_rgba(0,0,0,0.18)]"
      to="/deals"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_100%,rgba(0,0,0,0.75)_0,transparent_36%),linear-gradient(120deg,rgba(255,255,255,0.10),rgba(0,0,0,0.55))]" />
      <div className="absolute inset-x-0 bottom-0 h-[44px] bg-[repeating-linear-gradient(90deg,#1A1A1A_0,#1A1A1A_10px,#333_10px,#333_18px)] opacity-70" />
      <div className="relative z-10">
        <p className="text-[20px] font-black leading-none">
          Rolling <span className="text-primary">Deals</span>
        </p>
        <p className="mt-2 text-[13px] font-medium leading-none text-textPrimary">
          Get{' '}
          <span className="rounded-full bg-primary px-1 font-black">20%</span>{' '}
          off your first tyre fitment!
        </p>
        <div className="mx-auto mt-7 flex w-[68px] justify-between">
          <span className="h-1 w-4 rounded-full bg-surface" />
          <span className="h-1 w-4 rounded-full bg-surface" />
          <span className="h-1 w-4 rounded-full bg-surface/70" />
          <span className="h-1 w-4 rounded-full bg-surface/70" />
        </div>
      </div>
    </Link>
  );
}

function VehiclePhoto({ good }: { good?: boolean }) {
  return (
    <span
      className={`relative grid size-[82px] shrink-0 place-items-center overflow-hidden rounded-full border-[3px] ${
        good ? 'border-[#6FE83E]' : 'border-[#F04E4E]'
      } bg-[#E6E6E6]`}
    >
      <span
        className={`absolute inset-0 ${
          good
            ? 'bg-[linear-gradient(145deg,#BFD8FF_0%,#1F4FB8_55%,#0D2159_100%)]'
            : 'bg-[linear-gradient(145deg,#D9D9D9_0%,#D43B35_50%,#1E1E1E_100%)]'
        }`}
      />
      <CarFront
        aria-hidden
        className="relative z-10 text-surface drop-shadow"
        size={46}
        strokeWidth={2.4}
      />
    </span>
  );
}

function HomeVehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const isGood = vehicle.status === 'good';

  return (
    <Link
      className="block rounded-[17px] bg-surface px-4 py-3 shadow-[0_8px_22px_rgba(0,0,0,0.10)]"
      to={`/vehicles/${vehicle.id}`}
    >
      <div className="flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[19px] font-bold leading-tight text-textPrimary">
            {vehicle.name}
          </h3>
          <p className="text-[14px] font-medium leading-none text-[#6F6F6F]">
            {vehicle.registration}
          </p>

          <p className="mt-5 max-w-[135px] text-[13px] font-bold leading-[1.05] text-textPrimary">
            Next:{' '}
            {isGood ? (
              <span className="font-medium">Wheel rotation in 8 weeks</span>
            ) : (
              <>
                <span className="font-medium">Insurance </span>
                <span className="text-danger-text">expired</span>
              </>
            )}
          </p>
        </div>

        <VehiclePhoto good={isGood} />
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <span
          className={`inline-flex h-[22px] items-center gap-2 rounded-full border px-2.5 text-[12px] font-bold leading-none ${
            isGood
              ? 'border-[#65D845] bg-[#B9F7A2] text-[#1A1A1A]'
              : 'border-[#F04E4E] bg-[#FFDADA] text-[#1A1A1A]'
          }`}
        >
          <span
            className={`size-[10px] rounded-full ${
              isGood ? 'bg-[#6FE83E]' : 'bg-[#F04E4E]'
            }`}
          />
          {isGood ? 'All Good' : 'Attention Required'}
        </span>
        <span className="inline-flex items-center gap-1 text-[12px] font-medium leading-none text-[#8D8D8D]">
          {isGood ? 'Updated 1 day ago' : 'Updated yesterday'}
          <ChevronRight aria-hidden size={17} strokeWidth={2.5} />
        </span>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const { user } = useAuth();
  const homeVehicles = vehicleService.hasHomeVehicles()
    ? vehicleService.listAddedSync()
    : [];
  const firstName = user?.name.split(' ')[0] ?? 'Tendai';

  return (
    <Screen className="bg-surface px-[24px] pb-[126px] pt-0">
      {homeVehicles.length > 0 ? (
        <section>
          <div className="mb-5">
            <p className="text-[14px] font-bold uppercase tracking-normal text-textSecondary">
              Good morning
            </p>
            <h1 className="mt-0.5 text-[22px] font-black leading-none text-textPrimary">
              {firstName}
            </h1>
          </div>

          <DealBanner />

          <div className="mb-4 mt-6 flex items-center justify-between">
            <h2 className="text-[18px] font-black leading-none text-textPrimary">
              Your vehicles
            </h2>
            <Link
              aria-label="Add vehicle"
              className="grid size-[34px] place-items-center rounded-full bg-primary text-textPrimary shadow-yellow"
              to="/vehicles/add"
            >
              <Plus size={23} strokeWidth={2.8} />
            </Link>
          </div>

          <div className="grid gap-5">
            {homeVehicles.map((vehicle) => (
              <HomeVehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </section>
      ) : (
        <div className="flex min-h-[500px] flex-col">
          <section className="pt-0">
            <p className="text-[14px] font-bold uppercase tracking-normal text-textSecondary">
              Good morning
            </p>
            <h1 className="mt-0.5 text-[32px] font-bold leading-tight text-textPrimary">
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
    </Screen>
  );
}
