import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';

import { FormField } from '../../../shared/components/domain/FormField';
import { WizardStepper } from '../../../shared/components/domain/WizardStepper';
import { Screen } from '../../../shared/components/layout/Screen';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';
import { Input } from '../../../shared/components/primitives/Input';
import { Select } from '../../../shared/components/primitives/Select';
import { useUiStore } from '../../../shared/stores/uiStore';

const vehicleSetupSchema = z.object({
  name: z.string().min(2, 'Give the vehicle a name'),
  registration: z.string().min(3, 'Registration is required'),
  tyreSize: z.string().min(4, 'Tyre size is required'),
  reminderDay: z.string().min(1),
});

type VehicleSetupValues = z.infer<typeof vehicleSetupSchema>;

export default function VehicleSetupWizard() {
  const navigate = useNavigate();
  const { setWizardStep, wizardStep } = useUiStore();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<VehicleSetupValues>({
    resolver: zodResolver(vehicleSetupSchema),
    defaultValues: {
      name: 'Mazda CX-5',
      registration: 'AEN 4492',
      reminderDay: 'monday',
      tyreSize: '225/65 R17',
    },
  });

  function nextStep() {
    setWizardStep(Math.min(4, wizardStep + 1));
  }

  function onSubmit() {
    navigate('/home', { replace: true });
  }

  return (
    <Screen
      description="Add the first vehicle so Tyre Club can personalize reminders."
      title="Vehicle setup"
    >
      <WizardStepper currentStep={wizardStep} totalSteps={4} />
      <form className="mt-6 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        {wizardStep === 1 ? (
          <Card className="grid gap-4">
            <FormField error={errors.name?.message} label="Vehicle name">
              <Input {...register('name')} invalid={Boolean(errors.name)} />
            </FormField>
            <FormField
              error={errors.registration?.message}
              label="Registration"
            >
              <Input
                {...register('registration')}
                invalid={Boolean(errors.registration)}
              />
            </FormField>
          </Card>
        ) : null}
        {wizardStep === 2 ? (
          <Card className="grid gap-4">
            <FormField error={errors.tyreSize?.message} label="Tyre size">
              <Input
                {...register('tyreSize')}
                invalid={Boolean(errors.tyreSize)}
              />
            </FormField>
            <FormField label="Primary use">
              <Select defaultValue="daily">
                <option value="daily">Daily driving</option>
                <option value="fleet">Fleet operations</option>
                <option value="long-distance">Long-distance trips</option>
              </Select>
            </FormField>
          </Card>
        ) : null}
        {wizardStep === 3 ? (
          <Card className="grid gap-4">
            <FormField error={errors.reminderDay?.message} label="Reminder day">
              <Select {...register('reminderDay')}>
                <option value="monday">Monday</option>
                <option value="wednesday">Wednesday</option>
                <option value="friday">Friday</option>
              </Select>
            </FormField>
            <p className="text-sm text-textSecondary">
              We will group service, compliance and tyre reminders.
            </p>
          </Card>
        ) : null}
        {wizardStep === 4 ? (
          <Card>
            <p className="text-[15px] font-semibold text-textPrimary">
              Ready to go
            </p>
            <p className="mt-2 text-sm text-textSecondary">
              Your dashboard will show vehicle health, urgent checks, trips, and
              member deals.
            </p>
          </Card>
        ) : null}
        {wizardStep < 4 ? (
          <Button fullWidth onClick={nextStep}>
            Continue <ArrowRight size={18} />
          </Button>
        ) : (
          <Button fullWidth type="submit">
            Finish setup
          </Button>
        )}
      </form>
    </Screen>
  );
}
