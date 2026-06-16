import { Calendar, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { useVehicles } from '../../../shared/hooks/useAppData';
import {
  TripField,
  TripInput,
  TripPrimaryButton,
  TripStatusBar,
} from '../components/TripScreenChrome';

export default function PlanTripPage() {
  const navigate = useNavigate();
  const vehicles = useVehicles().data ?? [];

  return (
    <main className="min-h-screen bg-[#AFAFAF] text-textPrimary">
      <div className="bg-surface px-[18px]">
        <TripStatusBar />
      </div>

      <form
        className="fixed inset-x-0 bottom-0 mx-auto w-full max-w-[393px] rounded-t-[18px] bg-surface px-[24px] pb-6 pt-7 shadow-phone"
        onSubmit={(event) => {
          event.preventDefault();
          navigate('/trips/trip-002/active');
        }}
      >
        <div className="mx-auto mb-12 h-[5px] w-[104px] rounded-full bg-[#E0E0E0]" />

        <h1 className="text-[22px] font-bold leading-none">Plan a trip</h1>
        <p className="mt-4 text-[14px] font-medium leading-none text-[#888888]">
          Log before your journey
        </p>

        <div className="mt-7 grid gap-5">
          <TripField label="Vehicle">
            <span className="relative">
              <select className="h-10 w-full appearance-none rounded-[14px] border border-[#D9D9D9] bg-surface px-4 pr-10 text-[13px] font-medium text-textPrimary outline-none focus:border-primary">
                {(vehicles.length ? vehicles : []).map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.name} • {vehicle.registration}
                  </option>
                ))}
                {vehicles.length === 0 ? (
                  <option>Toyota Hilux • XYZ 789</option>
                ) : null}
              </select>
              <ChevronDown
                aria-hidden
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#555555]"
                size={16}
                strokeWidth={2.3}
              />
            </span>
          </TripField>

          <div className="grid grid-cols-2 gap-3">
            <TripField label="From">
              <TripInput placeholder="e.g. Harare" />
            </TripField>
            <TripField label="To">
              <TripInput placeholder="e.g. Bulawayo" />
            </TripField>
          </div>

          <TripField label="Date">
            <span className="relative">
              <TripInput placeholder="DD MMM YYYY" />
              <Calendar
                aria-hidden
                className="absolute right-4 top-1/2 -translate-y-1/2"
                size={18}
                strokeWidth={2.4}
              />
            </span>
          </TripField>

          <TripField label="Start mileage (km)">
            <TripInput placeholder="e.g. 84 320" />
          </TripField>
        </div>

        <TripPrimaryButton className="mt-9 w-full" type="submit">
          Save entry
        </TripPrimaryButton>
      </form>
    </main>
  );
}
