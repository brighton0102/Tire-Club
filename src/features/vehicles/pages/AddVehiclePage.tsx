import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { queryKeys } from '../../../shared/api/queryKeys';
import { vehicleService } from '../../../shared/services/dataServices';
import { VehicleChrome } from '../components/VehicleScreenChrome';

import type { InputHTMLAttributes, ReactNode } from 'react';

function FormInput({
  name,
  placeholder,
  type = 'text',
}: {
  name: string;
  placeholder: string;
  type?: InputHTMLAttributes<HTMLInputElement>['type'];
}) {
  return (
    <input
      className="h-10 w-full rounded-[14px] border border-[#D9D9D9] bg-surface px-4 text-[13px] font-medium text-textPrimary outline-none placeholder:text-[#A0A0A0] focus:border-primary"
      name={name}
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

function FuelOption({ active, label }: { active?: boolean; label: string }) {
  return (
    <button
      className={`h-10 rounded-[14px] border px-4 text-[12px] font-medium ${
        active
          ? 'border-textPrimary bg-surface text-textPrimary'
          : 'border-[#D9D9D9] bg-surface text-[#A0A0A0]'
      }`}
      type="button"
    >
      {label}
    </button>
  );
}

export default function AddVehiclePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const createVehicle = useMutation({
    mutationFn: vehicleService.create,
    onSuccess: (vehicle) => {
      queryClient.setQueryData(queryKeys.vehicles, (current) => {
        const vehicles = Array.isArray(current) ? current : [];

        return [vehicle, ...vehicles];
      });
      void queryClient.invalidateQueries({ queryKey: queryKeys.vehicles });
      navigate('/home');
    },
  });

  return (
    <VehicleChrome className="bg-surface px-[26px] pb-8">
      <form
        className="pt-[64px]"
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);

          createVehicle.mutate({
            colour: String(formData.get('colour') ?? ''),
            make: String(formData.get('make') ?? ''),
            mileage: String(formData.get('mileage') ?? ''),
            model: String(formData.get('model') ?? ''),
            registration: String(formData.get('registration') ?? ''),
            year: String(formData.get('year') ?? ''),
          });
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
                Add a photo of your vehicle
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
            <FormInput name="make" placeholder="e.g. Toyota" />
          </Field>
          <Field label="Model">
            <FormInput name="model" placeholder="e.g. Hilux" />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Year">
              <FormInput name="year" placeholder="e.g. 2010" type="number" />
            </Field>
            <Field label="Colour">
              <FormInput name="colour" placeholder="e.g. White" />
            </Field>
          </div>
          <Field label="Registration plate">
            <FormInput name="registration" placeholder="e.g. ABC 123" />
          </Field>
          <Field label="Current mileage (km)">
            <FormInput name="mileage" placeholder="e.g. 84 320" />
          </Field>
        </section>

        <section className="mt-7 grid gap-3">
          <h2 className="text-[18px] font-bold leading-none">
            Engine & transmission
          </h2>
          <Field label="Fuel type">
            <div className="grid grid-cols-4 gap-2">
              <FuelOption active label="Petrol" />
              <FuelOption label="Diesel" />
              <FuelOption label="Electric" />
              <FuelOption label="Hybrid" />
            </div>
          </Field>
        </section>

        <button
          className="mt-7 h-12 w-full rounded-[10px] bg-primary text-[15px] font-bold text-textPrimary shadow-yellow"
          disabled={createVehicle.isPending}
          type="submit"
        >
          {createVehicle.isPending ? 'Saving vehicle...' : 'Save vehicle'}
        </button>
      </form>
    </VehicleChrome>
  );
}
