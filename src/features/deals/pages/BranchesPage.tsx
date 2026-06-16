import { BranchCard } from '../../../shared/components/domain/BranchCard';
import { Screen } from '../../../shared/components/layout/Screen';
import { LoadingState } from '../../../shared/components/primitives/LoadingState';
import { useBranches } from '../../../shared/hooks/useAppData';

export default function BranchesPage() {
  const query = useBranches();

  return (
    <Screen
      description="Deep links can open native maps from branch actions."
      title="Branches & hours"
    >
      {query.isLoading ? <LoadingState label="Loading branches" /> : null}
      <div className="grid gap-3">
        {(query.data ?? []).map((branch) => (
          <BranchCard key={branch.id} branch={branch} />
        ))}
      </div>
    </Screen>
  );
}
