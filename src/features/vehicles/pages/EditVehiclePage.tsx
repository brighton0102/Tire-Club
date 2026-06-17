import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Camera, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { queryKeys } from '../../../shared/api/queryKeys';
import { Modal } from '../../../shared/components/primitives/Modal';
import { useVehicle } from '../../../shared/hooks/useAppData';
import { vehicleService } from '../../../shared/services/dataServices';
import { VehicleChrome } from '../components/VehicleScreenChrome';

import type { ReactNode } from 'react';

function FormInput({
  defaultValue,
  placeholder,
  type = 'text',
}: {
  defaultValue?: string | number;
  placeholder: string;
  type?: string;
}) {
  return (
    <input
      className="h-10 w-full rounded-[14px] border border-[#D9D9D9] bg-surface px-4 text-[13px] font-medium text-textPrimary outline-none placeholder:text-[#A0A0A0] focus:border-primary"
      defaultValue={defaultValue}
      placeholder={placeholder}
      type={type}
    />
  );
}

function Field({ children, label }: { children: ReactNode; label: string }) {
  return (
    <label className="grid gap-1.5 text-[13px] font-bold leading-none text-[#8B8B8B]">
      {label}
      {children}
    </label>
  );
}

export default function EditVehiclePage() {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { data: vehicle } = useVehicle(vehicleId);
  const deleteVehicle = useMutation({
    mutationFn: () => vehicleService.delete(vehicleId ?? ''),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.vehicles });
      navigate('/vehicles');
    },
  });

  return (
    <VehicleChrome className="bg-surface px-[26px] pb-8">
      <form
        className="pt-[29px]"
        onSubmit={(event) => {
          event.preventDefault();
          navigate(`/vehicles/${vehicleId}`);
        }}
      >
        <section>
          <h1 className="mb-3 text-[18px] font-bold leading-none">
            Vehicle photo
          </h1>
          <button
            className="grid h-[88px] w-full place-items-center rounded-[10px] bg-[#DEDEDE] text-center"
            type="button"
          >
            <span>
              <Camera
                aria-hidden
                className="mx-auto mb-1"
                size={24}
                strokeWidth={2.6}
              />
              <span className="block text-[14px] font-medium leading-none">
                Update your vehicle photo
              </span>
              <span className="mt-1 block text-[12px] font-medium leading-none">
                Optional - tap to upload
              </span>
            </span>
          </button>
        </section>

        <section className="mt-6 grid gap-3">
          <h2 className="text-[18px] font-bold leading-none">
            Vehicle details
          </h2>
          <Field label="Make">
            <FormInput defaultValue={vehicle?.make} placeholder="e.g. Toyota" />
          </Field>
          <Field label="Model">
            <FormInput defaultValue={vehicle?.model} placeholder="e.g. Hilux" />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Year">
              <FormInput
                defaultValue={vehicle?.year}
                placeholder="e.g. 2010"
                type="number"
              />
            </Field>
            <Field label="Colour">
              <FormInput placeholder="e.g. White" />
            </Field>
          </div>
          <Field label="Registration plate">
            <FormInput
              defaultValue={vehicle?.registration}
              placeholder="e.g. ABC 123"
            />
          </Field>
          <Field label="Current mileage (km)">
            <FormInput
              defaultValue={vehicle?.odometerKm}
              placeholder="e.g. 84 320"
            />
          </Field>
        </section>

        <div className="mt-7 grid gap-2">
          <button
            className="h-12 w-full rounded-[10px] bg-yellow-cta text-[15px] font-bold text-textPrimary shadow-yellow"
            type="submit"
          >
            Save changes
          </button>
          <button
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-[#F04E4E] bg-surface text-[15px] font-bold text-[#E22E2E]"
            type="button"
            onClick={() => setIsDeleteOpen(true)}
          >
            <Trash2 size={13} strokeWidth={2.3} />
            Remove vehicle
          </button>
        </div>
      </form>
      {vehicle ? (
        <Modal
          isOpen={isDeleteOpen}
          title="Remove vehicle?"
          onClose={() => setIsDeleteOpen(false)}
        >
          <p className="text-[13px] font-medium leading-5 text-[#666666]">
            This removes {vehicle.name} and its mock check history from this
            device.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button
              className="h-11 rounded-[10px] border border-[#D7D7D7] bg-surface text-[14px] font-bold"
              type="button"
              onClick={() => setIsDeleteOpen(false)}
            >
              Cancel
            </button>
            <button
              className="h-11 rounded-[10px] bg-[#DF5656] text-[14px] font-bold text-textPrimary disabled:opacity-60"
              disabled={deleteVehicle.isPending}
              type="button"
              onClick={() => deleteVehicle.mutate()}
            >
              Remove
            </button>
          </div>
        </Modal>
      ) : null}
    </VehicleChrome>
  );
}
