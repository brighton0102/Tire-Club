import { FormField } from '../../../shared/components/domain/FormField';
import { Screen } from '../../../shared/components/layout/Screen';
import { Card } from '../../../shared/components/primitives/Card';
import { Select } from '../../../shared/components/primitives/Select';

export default function AppSettingsPage() {
  return (
    <Screen
      description="General preferences for the mobile app."
      title="App settings"
    >
      <Card className="grid gap-4">
        <FormField label="Distance units">
          <Select defaultValue="km">
            <option value="km">Kilometres</option>
            <option value="mi">Miles</option>
          </Select>
        </FormField>
        <FormField label="Default landing screen">
          <Select defaultValue="home">
            <option value="home">Home</option>
            <option value="vehicles">Vehicles</option>
            <option value="health">Health</option>
          </Select>
        </FormField>
      </Card>
    </Screen>
  );
}
