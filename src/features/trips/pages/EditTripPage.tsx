import { useNavigate, useParams } from 'react-router-dom';

import { useTrip } from '../../../shared/hooks/useAppData';
import {
  TripMiniStat,
  TripPrimaryButton,
  TripStatusBar,
} from '../components/TripScreenChrome';

function RouteTitle({ title }: { title?: string }) {
  const [from, to] = (title ?? 'Harare to Bulawayo').split(' to ');

  return (
    <>
      {from}
      {to ? ' → ' : ''}
      {to}
    </>
  );
}

export default function EditTripPage() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { data: trip } = useTrip(tripId);

  return (
    <main className="min-h-screen bg-[#AFAFAF] text-textPrimary">
      <div className="bg-surface px-[18px]">
        <TripStatusBar />
      </div>

      <form
        className="fixed inset-x-0 bottom-0 mx-auto w-full max-w-[393px] rounded-t-[18px] bg-surface px-[24px] pb-6 pt-6 shadow-phone"
        onSubmit={(event) => {
          event.preventDefault();
          navigate('/trips');
        }}
      >
        <div className="mx-auto mb-12 h-[5px] w-[104px] rounded-full bg-[#E0E0E0]" />

        <div className="mb-6 flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[22px] font-bold leading-none">
              <RouteTitle title={trip?.title} />
            </h1>
            <p className="mt-6 text-[18px] font-bold leading-none text-[#8B8B8B]">
              BMW Series 3 • ABC 123
            </p>
            <p className="mt-3 text-[14px] font-medium leading-none text-[#777777]">
              Planned • 20 Jan 2026
            </p>
          </div>
          <span className="inline-flex h-[28px] items-center gap-2 rounded-full border border-[#EFA12C] bg-[#FFD99B] px-3 text-[14px] font-medium leading-none">
            <span className="size-[10px] rounded-full bg-[#EFA12C]" />
            Upcoming
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <TripMiniStat label="Est. distance" value="440 km" />
          <TripMiniStat label="Date" value="20 Jan 2026" />
          <TripMiniStat label="Start mileage" value="21 050 km" />
          <TripMiniStat label="Est. fuel cost" value="~$45" />
        </div>

        <div className="mt-5 border-t border-[#E5E5E5] pt-5">
          <label className="grid gap-3 text-[18px] font-bold leading-none text-[#8B8B8B]">
            Notes
            <textarea
              className="min-h-[74px] resize-none rounded-[14px] border border-[#D9D9D9] bg-surface px-4 py-3 text-[13px] font-medium text-textPrimary outline-none placeholder:text-[#909090] focus:border-primary"
              defaultValue="Family trip"
            />
          </label>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-5">
          <button
            className="h-12 rounded-[10px] border border-[#D7D7D7] bg-surface text-[15px] font-bold text-textPrimary"
            type="button"
            onClick={() => navigate('/trips')}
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

        <TripPrimaryButton className="mt-7 w-full" type="submit">
          Mark as complete
        </TripPrimaryButton>
      </form>
    </main>
  );
}
