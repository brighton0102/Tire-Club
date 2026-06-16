import { zodResolver } from '@hookform/resolvers/zod';
import { Bell, CalendarDays, ChevronRight, Mail, Phone } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';

import { useUiStore } from '../../../shared/stores/uiStore';
import { cn } from '../../../shared/utils/cn';
import {
  AuthBackButton,
  AuthInput,
  AuthPrimaryButton,
  AuthSecondaryButton,
  ChoicePill,
  FieldLabel,
  SetupScreen,
  StepProgress,
} from '../../auth/components/AuthScreenChrome';
import { ProfileToggle } from '../../profile/components/ProfileScreenChrome';

const vehicleSetupSchema = z.object({
  mileage: z.string().optional(),
  name: z.string().optional(),
  registration: z.string().optional(),
  whatsapp: z.string().optional(),
  year: z.string().optional(),
});

type VehicleSetupValues = z.infer<typeof vehicleSetupSchema>;

function WizardHeader({
  currentStep,
  onBack,
}: {
  currentStep: number;
  onBack: () => void;
}) {
  return (
    <>
      <div className="flex items-center gap-4">
        <AuthBackButton className="-ml-[24px]" onClick={onBack} />
        <StepProgress currentStep={currentStep} />
      </div>
      <p className="ml-[64px] mt-1 text-[13px] font-medium text-textSecondary">
        Step {currentStep} of 4
      </p>
    </>
  );
}

function NotificationRow({
  caption,
  enabled,
  icon,
  title,
  trailing,
}: {
  caption: string;
  enabled?: boolean;
  icon: 'bell' | 'calendar' | 'mail' | 'phone';
  title: string;
  trailing?: 'chevron' | 'toggle';
}) {
  const icons = {
    bell: Bell,
    calendar: CalendarDays,
    mail: Mail,
    phone: Phone,
  };
  const Icon = icons[icon];

  return (
    <div className="flex min-h-[54px] items-center gap-3 border-b border-[#E8E8E8] last:border-b-0">
      <span className="grid size-[30px] shrink-0 place-items-center rounded-[8px] border border-[#6A82D8] bg-[#BFD0FF] text-[#314B99]">
        <Icon size={18} strokeWidth={2.1} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-black leading-tight">
          {title}
        </span>
        <span className="block text-[11px] font-medium leading-tight text-textSecondary">
          {caption}
        </span>
      </span>
      {trailing === 'chevron' ? (
        <ChevronRight size={18} className="text-textSecondary" />
      ) : (
        <ProfileToggle enabled={enabled} />
      )}
    </div>
  );
}

function TyreCard({ title }: { title: string }) {
  return (
    <section className="rounded-[12px] border border-[#E2E2E2] bg-surface p-3">
      <h3 className="mb-2 text-[13px] font-black leading-tight">{title}</h3>
      <div className="grid gap-2">
        <AuthInput className="h-[34px] rounded-[10px]" placeholder="Size" />
        <AuthInput className="h-[34px] rounded-[10px]" placeholder="Brand" />
        <AuthInput
          className="h-[34px] rounded-[10px]"
          placeholder="Date bought"
        />
      </div>
    </section>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[#E8E8E8] py-4 last:border-b-0">
      <span className="text-[14px] font-black text-textPrimary">{label}</span>
      <span className="text-right text-[13px] font-semibold text-textPrimary">
        {value}
      </span>
    </div>
  );
}

export default function VehicleSetupWizard() {
  const navigate = useNavigate();
  const { setWizardStep, wizardStep } = useUiStore();
  const currentStep = Math.min(4, Math.max(1, wizardStep));
  const { handleSubmit, register } = useForm<VehicleSetupValues>({
    resolver: zodResolver(vehicleSetupSchema),
    defaultValues: {
      mileage: '',
      name: '',
      registration: '',
      whatsapp: '',
      year: '',
    },
  });

  function goBack() {
    if (currentStep > 1) {
      setWizardStep(currentStep - 1);
      return;
    }

    navigate(-1);
  }

  function goNext() {
    setWizardStep(Math.min(4, currentStep + 1));
  }

  function finishSetup() {
    setWizardStep(1);
    navigate('/home', { replace: true });
  }

  return (
    <SetupScreen>
      <form
        className="flex min-h-[calc(100vh-35px)] flex-col px-[24px] pb-6 pt-[40px]"
        onSubmit={handleSubmit(finishSetup)}
      >
        <WizardHeader currentStep={currentStep} onBack={goBack} />

        {currentStep === 1 ? (
          <section className="mt-4">
            <h1 className="text-[22px] font-black leading-tight">
              Tell us about your vehicle
            </h1>
            <p className="mt-3 max-w-[280px] text-[14px] font-semibold leading-[1.15] text-textSecondary">
              This helps us track maintenance and reminders accurately.
            </p>

            <div className="mt-6 grid gap-4">
              <label>
                <FieldLabel required>Vehicle Alias</FieldLabel>
                <AuthInput
                  placeholder="eg. Toyota Hilux / Mike's Truck"
                  {...register('name')}
                />
              </label>
              <label>
                <FieldLabel>Year</FieldLabel>
                <AuthInput placeholder="e.g. 2010" {...register('year')} />
              </label>
              <label>
                <FieldLabel>Registration plate</FieldLabel>
                <AuthInput
                  placeholder="e.g. ABC 123"
                  {...register('registration')}
                />
              </label>
              <label>
                <FieldLabel>Current mileage (km)</FieldLabel>
                <AuthInput placeholder="e.g. 84 320" {...register('mileage')} />
              </label>
            </div>

            <div className="mt-6">
              <FieldLabel required>Fuel type</FieldLabel>
              <div className="grid grid-cols-4 gap-2">
                <ChoicePill active className="px-0">
                  Petrol
                </ChoicePill>
                <ChoicePill className="px-0">Diesel</ChoicePill>
                <ChoicePill className="px-0">Electric</ChoicePill>
                <ChoicePill className="px-0">Hybrid</ChoicePill>
              </div>
            </div>

            <div className="mt-6">
              <FieldLabel required>Transmission</FieldLabel>
              <div className="grid grid-cols-2 gap-3">
                <ChoicePill active>Manual</ChoicePill>
                <ChoicePill>Automatic</ChoicePill>
              </div>
            </div>
          </section>
        ) : null}

        {currentStep === 2 ? (
          <section className="mt-4">
            <h1 className="text-[22px] font-black leading-tight">
              Tyre details
            </h1>
            <p className="mt-3 max-w-[280px] text-[14px] font-semibold leading-[1.15] text-textSecondary">
              Log your current tyres. You can update these any time
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              <TyreCard title="Front left" />
              <TyreCard title="Front right" />
              <TyreCard title="Rear left" />
              <TyreCard title="Rear right" />
            </div>

            <section className="mt-7">
              <h2 className="text-[15px] font-black text-textSecondary">
                Spare tyre (optional)
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-4">
                <AuthInput placeholder="Size" />
                <AuthInput placeholder="Brand" />
              </div>
            </section>
          </section>
        ) : null}

        {currentStep === 3 ? (
          <section className="mt-4">
            <h1 className="text-[22px] font-black leading-tight">
              Stay in the loop
            </h1>
            <p className="mt-3 max-w-[250px] text-[14px] font-semibold leading-[1.15] text-textSecondary">
              We&apos;ll remind you about checks, expiring documents and
              upcoming services
            </p>

            <label className="mt-7 block">
              <FieldLabel>WhatsApp number</FieldLabel>
              <AuthInput
                placeholder="e.g. +263 77 123 4567"
                {...register('whatsapp')}
              />
            </label>

            <section className="mt-8">
              <h2 className="text-[15px] font-black leading-none">
                Notifications
              </h2>
              <div className="mt-4 rounded-[16px] bg-surface px-4 py-2 shadow-[0_5px_16px_rgba(0,0,0,0.12)]">
                <NotificationRow
                  caption="In-app alerts"
                  enabled
                  icon="bell"
                  title="Push notifications"
                />
                <NotificationRow
                  caption="Chat-based notifications"
                  enabled
                  icon="phone"
                  title="WhatsApp reminders"
                />
                <NotificationRow
                  caption="Notifications to your inbox"
                  icon="mail"
                  title="Email reminders"
                />
                <NotificationRow
                  caption="Pick your monthly alert date"
                  icon="calendar"
                  title="Select default reminder date"
                  trailing="chevron"
                />
              </div>
            </section>
          </section>
        ) : null}

        {currentStep === 4 ? (
          <section className="mt-8 text-center">
            <div className="mx-auto grid size-[68px] place-items-center rounded-[8px] bg-yellow-cta text-[32px] font-black text-surface shadow-yellow">
              TM
            </div>
            <h1 className="mt-8 text-[22px] font-black leading-tight">
              You&apos;re all set, Tendai!
            </h1>
            <p className="mx-auto mt-5 max-w-[270px] text-[13px] font-semibold leading-[1.15] text-textSecondary">
              Here&apos;s a summary of what we&apos;ve set up for you. You can
              update any of this in your profile.
            </p>

            <section className="mt-10 rounded-[16px] bg-surface px-5 py-2 text-left shadow-[0_5px_16px_rgba(0,0,0,0.12)]">
              <SummaryRow label="Total vehicles" value="1" />
              <SummaryRow label="Vehicle" value="Toyota Hilux" />
              <SummaryRow label="Plate" value="XYZ 789" />
              <SummaryRow label="Mileage" value="84 320 km" />
              <SummaryRow label="Tyres logged" value="4" />
              <SummaryRow label="Reminders" value="WhatsApp + In-app" />
            </section>
          </section>
        ) : null}

        <div
          className={cn(
            'mt-auto grid grid-cols-[1fr_1fr] gap-3 pt-8',
            currentStep === 4 ? 'pt-10' : '',
          )}
        >
          {currentStep === 4 ? (
            <>
              <AuthSecondaryButton onClick={() => setWizardStep(1)}>
                Add New Vehicle
              </AuthSecondaryButton>
              <AuthPrimaryButton type="submit">Finish</AuthPrimaryButton>
            </>
          ) : (
            <>
              <AuthSecondaryButton onClick={goNext}>
                Skip for now
              </AuthSecondaryButton>
              <AuthPrimaryButton onClick={goNext}>Continue</AuthPrimaryButton>
            </>
          )}
        </div>
      </form>
    </SetupScreen>
  );
}
