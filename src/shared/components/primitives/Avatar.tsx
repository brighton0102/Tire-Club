import { cn } from '../../utils/cn';

type AvatarProps = {
  name?: string;
  className?: string;
};

export function Avatar({ className, name }: AvatarProps) {
  const initials =
    name
      ?.split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() ?? 'TM';

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid size-[50px] place-items-center rounded-[10px] border border-primary/20 bg-primary text-[22px] font-bold text-surface shadow-yellow',
        className,
      )}
    >
      {initials || 'TM'}
    </span>
  );
}
