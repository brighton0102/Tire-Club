import { Check, ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

import { ErrorState } from '../../../shared/components/primitives/ErrorState';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useTrip } from '../../../shared/hooks/useAppData';
import {
  TripMiniStat,
  TripPanel,
  TripPrimaryButton,
  TripScreen,
} from '../components/TripScreenChrome';

function RouteTitle({ title }: { title: string }) {
  const [from, to] = title.split(' to ');

  return (
    <>
      {from}
      {to ? ' → ' : ''}
      {to}
    </>
  );
}

export default function PastTripDetailsPage() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { data: trip, isLoading } = useTrip(tripId);

  if (isLoading) {
    return (
      <TripScreen>
        <LoadingState label="Loading trip" />
      </TripScreen>
    );
  }

  if (!trip) {
    return (
      <TripScreen>
        <ErrorState message="Trip could not be found." />
      </TripScreen>
    );
  }

  return (
    <TripScreen className="pb-8">
      <div className="pt-[20px]">
        <TripPanel className="p-4">
          <div className="mb-5 flex items-start gap-2">
            <button
              aria-label="Back to trips"
              className="mt-1 grid size-[34px] shrink-0 place-items-center rounded-full bg-yellow-cta"
              type="button"
              onClick={() => navigate('/trips')}
            >
              <ChevronLeft size={22} strokeWidth={2.8} />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-[22px] font-bold leading-none">
                <RouteTitle title={trip.title} />
              </h1>
              <p className="mt-2 text-[14px] font-medium uppercase leading-none text-[#777777]">
                Toyota Hilux • XYZ 789
              </p>
            </div>
            <span className="inline-flex h-[28px] items-center gap-2 rounded-full border border-[#65D845] bg-[#B9F7A2] px-3 text-[14px] font-medium leading-none">
              <span className="size-[10px] rounded-full bg-[#57D534]" />
              Completed
            </span>
          </div>
          <p className="mb-5 text-right text-[14px] font-medium leading-none text-[#777777]">
            4 Jan, 2026
          </p>

          <div className="grid grid-cols-2 gap-3">
            <TripMiniStat label="Distance" value={`${trip.distanceKm} km`} />
            <TripMiniStat label="Duration" value="4h 20m" />
            <TripMiniStat label="Start mileage" value="84 320 km" />
            <TripMiniStat label="End mileage" value="84 760 km" />
          </div>
        </TripPanel>

        <h2 className="mb-4 mt-8 text-[18px] font-bold leading-none">
          Cost breakdown
        </h2>
        <TripPanel className="px-4 py-3">
          {[
            ['Fuel', `$${trip.estimatedCost}.00`],
            ['Tollgates', '$4.00'],
            ['Other', '$0.00'],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between border-b border-[#E5E5E5] py-3 text-[15px] font-bold"
            >
              <span>{label}</span>
              <span className="text-[#555555]">{value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between py-4 text-[20px] font-bold">
            <span>Total</span>
            <span className="text-[#555555]">
              ${trip.actualCost ?? trip.estimatedCost + 4}.00
            </span>
          </div>
        </TripPanel>

        <h2 className="mb-4 mt-8 text-[18px] font-bold leading-none">Notes</h2>
        <TripPanel className="text-[18px] font-medium leading-tight text-[#555555]">
          Road works on A5 near Gweru added 30 min to journey
        </TripPanel>

        <div className="mt-14 grid grid-cols-2 gap-5">
          <button
            className="h-12 rounded-[10px] border border-[#D7D7D7] bg-surface text-[15px] font-bold text-textPrimary"
            type="button"
            onClick={() => navigate(`/trips/${trip.id}/edit`)}
          >
            Edit
          </button>
          <button
            className="h-12 rounded-[10px] bg-[#DF5656] text-[15px] font-bold text-textPrimary"
            type="button"
            onClick={() => navigate('/trips')}
          >
            Delete
          </button>
        </div>

        {trip.status === 'active' ? (
          <TripPrimaryButton
            className="mt-4 w-full"
            onClick={() => navigate(`/trips/${trip.id}/active`)}
          >
            <span className="inline-flex items-center gap-2">
              <Check size={18} /> Open tracker
            </span>
          </TripPrimaryButton>
        ) : null}
      </div>
    </TripScreen>
  );
}
