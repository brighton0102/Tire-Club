import { Calendar, Check, ChevronLeft, Plus } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import { ErrorState } from '../../../shared/components/primitives/ErrorState';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useVehicle, useVehicleChecks } from '../../../shared/hooks/useAppData';
import {
  MiniStat,
  VehicleChrome,
  VehiclePanel,
} from '../components/VehicleScreenChrome';

function CompactInput({
  placeholder,
  type = 'text',
}: {
  placeholder: string;
  type?: string;
}) {
  return (
    <input
      className="h-10 w-full rounded-[14px] border border-[#D9D9D9] bg-surface px-4 text-[13px] font-medium text-textPrimary outline-none placeholder:text-[#8A8A8A] focus:border-primary"
      placeholder={placeholder}
      type={type}
    />
  );
}

function LogEntrySheet({
  isOpen,
  onClose,
  title,
  vehicleName,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  vehicleName: string;
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/25">
      <section className="w-full max-w-[393px] rounded-t-[18px] bg-surface px-[14px] pb-4 pt-8 shadow-phone">
        <div className="mx-auto mb-6 h-[4px] w-[68px] rounded-full bg-[#E0E0E0]" />
        <h2 className="text-[18px] font-bold leading-none">Log new entry</h2>
        <p className="mt-2 text-[14px] font-medium leading-none text-[#888888]">
          {title} &bull; {vehicleName}
        </p>

        <div className="mt-5 grid gap-3">
          <label className="grid gap-1.5 text-[13px] font-bold text-[#888888]">
            Date checked
            <span className="relative">
              <CompactInput placeholder="06/12/2026" />
              <Calendar
                aria-hidden
                className="absolute right-3 top-1/2 -translate-y-1/2"
                size={14}
                strokeWidth={2.5}
              />
            </span>
          </label>
          <label className="grid gap-1.5 text-[13px] font-bold text-[#888888]">
            Location / Fitment centre
            <CompactInput placeholder="e.g. Tyre Club Samora Machel" />
          </label>
          <label className="grid gap-1.5 text-[13px] font-bold text-[#888888]">
            Pressure readings (PSI)
            <div className="grid grid-cols-2 gap-2">
              <CompactInput placeholder="Front left" />
              <CompactInput placeholder="Front right" />
              <CompactInput placeholder="Rear left" />
              <CompactInput placeholder="Rear right" />
            </div>
          </label>
          <label className="grid gap-1.5 text-[13px] font-bold text-[#888888]">
            Notes (optional)
            <CompactInput placeholder="Any observations..." />
          </label>
          <button
            className="mt-1 h-12 rounded-[10px] bg-primary text-[15px] font-bold text-textPrimary shadow-yellow"
            type="button"
            onClick={onClose}
          >
            Save entry
          </button>
        </div>
      </section>
    </div>
  );
}

export default function CheckDetailPage() {
  const { checkId, vehicleId } = useParams();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const vehicleQuery = useVehicle(vehicleId);
  const checksQuery = useVehicleChecks(vehicleId);
  const check = (checksQuery.data ?? []).find((item) => item.id === checkId);
  const vehicle = vehicleQuery.data;

  if (checksQuery.isLoading || vehicleQuery.isLoading) {
    return (
      <VehicleChrome>
        <LoadingState label="Loading check" />
      </VehicleChrome>
    );
  }

  if (!check || !vehicle) {
    return (
      <VehicleChrome>
        <ErrorState message="Check could not be found." />
      </VehicleChrome>
    );
  }

  return (
    <VehicleChrome>
      <div className="pt-[60px]">
        <VehiclePanel className="p-3">
          <div className="mb-4 flex items-center gap-2">
            <button
              aria-label="Back to vehicle"
              className="grid size-[22px] place-items-center rounded-full bg-primary"
              type="button"
              onClick={() => history.back()}
            >
              <ChevronLeft size={16} strokeWidth={2.8} />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-[18px] font-bold leading-none">
                {check.title}
              </h1>
              <p className="mt-1 text-[13px] font-medium uppercase leading-none text-[#7A7A7A]">
                {vehicle.name} &bull; {vehicle.registration}
              </p>
            </div>
            <span className="ml-auto rounded-full bg-[#FFD99B] px-3 py-1 text-[12px] font-bold">
              Due in 5 days
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <MiniStat label="Last checked" value="12 May 2025" />
            <MiniStat label="Next due" value="12 Jun 2025" />
            <MiniStat label="Frequency" value="Monthly" />
            <MiniStat label="Total checks" value="8 logged" />
          </div>

          <p className="mt-4 border-t border-[#E6E6E6] pt-3 text-[13px] font-medium leading-tight text-[#555555]">
            To extend the life of your tyres and ensure your ride is safe, check
            tyre pressure monthly at a reputable fitment centre.
          </p>
        </VehiclePanel>

        <VehiclePanel className="mt-4 flex items-center justify-between px-3 py-3">
          <div>
            <h2 className="text-[18px] font-bold leading-none">Reminder</h2>
            <p className="mt-3 text-[14px] font-bold leading-none">
              Monthly reminder on the 12th
            </p>
            <p className="mt-1 text-[12px] font-medium leading-none">
              WhatsApp + push notification
            </p>
          </div>
          <span className="relative h-[22px] w-[42px] rounded-full bg-primary shadow-yellow">
            <span className="absolute right-[2px] top-[2px] size-[18px] rounded-full bg-textPrimary" />
          </span>
        </VehiclePanel>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between px-1">
            <h2 className="text-[18px] font-bold leading-none">Log history</h2>
            <button
              aria-label="Log entry"
              className="grid size-[34px] place-items-center rounded-full bg-primary shadow-yellow"
              type="button"
              onClick={() => setIsSheetOpen(true)}
            >
              <Plus size={22} strokeWidth={2.8} />
            </button>
          </div>

          <VehiclePanel className="px-2.5 py-1.5">
            {[
              [
                'Check at Samora Machel',
                '12 May 2025 · All 4 tyres',
                '1mo ago',
              ],
              ['Check at Borrowdale', '10 Apr 2025', '2mo ago'],
              ['Check at Borrowdale', '10 Mar 2025 · All 4 tyres', '3mo ago'],
              [
                'Check at Samora Machel',
                '10 Feb 2025 · All 4 tyres',
                '4mo ago',
              ],
              ['Check at Simon Muzende', '10 Jan 2025', '5mo ago'],
            ].map(([title, detail, age]) => (
              <div
                key={`${title}-${age}`}
                className="flex items-center gap-2 border-b border-[#E5E5E5] py-3 last:border-b-0"
              >
                <span className="grid size-[30px] shrink-0 place-items-center rounded-[9px] border border-[#65D845] bg-[#B9F7A2]">
                  <Check size={18} strokeWidth={2.4} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold leading-tight">
                    {title}
                  </p>
                  <p className="text-[12px] font-medium leading-tight text-[#666666]">
                    {detail}
                  </p>
                </div>
                <span className="text-[12px] font-medium text-[#666666]">
                  {age}
                </span>
              </div>
            ))}
          </VehiclePanel>
        </div>
      </div>

      <LogEntrySheet
        isOpen={isSheetOpen}
        title={check.title}
        vehicleName={vehicle.name}
        onClose={() => setIsSheetOpen(false)}
      />
    </VehicleChrome>
  );
}
