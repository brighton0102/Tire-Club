import { Screen } from '../../../shared/components/layout/Screen';
import { Badge } from '../../../shared/components/primitives/Badge';
import { Card } from '../../../shared/components/primitives/Card';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useProducts } from '../../../shared/hooks/useAppData';

export default function ProductsPage() {
  const query = useProducts();

  return (
    <Screen
      description="Services grouped by category and future backend DTOs."
      title="Products & services"
    >
      {query.isLoading ? <LoadingState label="Loading products" /> : null}
      <div className="grid gap-3">
        {(query.data ?? []).map((product) => (
          <Card key={product.id}>
            <Badge tone="neutral">{product.category}</Badge>
            <p className="mt-3 font-bold text-textPrimary">{product.name}</p>
            <p className="mt-1 text-sm text-textSecondary">
              {product.description}
            </p>
          </Card>
        ))}
      </div>
    </Screen>
  );
}
