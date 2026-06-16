import { Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import { DealCard } from '../../../shared/components/domain/DealCard';
import { PageSection } from '../../../shared/components/layout/PageSection';
import { Screen } from '../../../shared/components/layout/Screen';
import { Button } from '../../../shared/components/primitives/Button';
import { Card } from '../../../shared/components/primitives/Card';
import { EmptyState } from '../../../shared/components/primitives/EmptyState';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useDeals } from '../../../shared/hooks/useAppData';

export default function DealsHubPage() {
  const query = useDeals();

  return (
    <Screen
      description="Commercial offers and Tyre Club member resources."
      title="Deals"
    >
      <PageSection title="Promotions">
        {query.isLoading ? <LoadingState label="Loading deals" /> : null}
        {(query.data ?? []).length === 0 ? (
          <EmptyState
            title="No deals available"
            description="Check back soon for member offers."
          />
        ) : (
          <div className="grid gap-3">
            {(query.data ?? []).map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        )}
      </PageSection>
      <PageSection title="Tyre Club">
        <Card className="bg-[#2F2F2F] text-surface">
          <Building2 aria-hidden className="mb-4 text-primary" size={28} />
          <p className="text-[20px] font-bold">Branches, products and help</p>
          <p className="mt-2 text-sm text-surface/70">
            Find nearby service points and common products.
          </p>
          <Button className="mt-5" fullWidth variant="secondary">
            <Link to="/tyre-club">Open Tyre Club hub</Link>
          </Button>
        </Card>
      </PageSection>
    </Screen>
  );
}
