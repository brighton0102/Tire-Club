import { forwardRef, type SelectHTMLAttributes } from 'react';

import { cn } from '../../utils/cn';

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'h-10 w-full rounded-[14.5px] border border-border-field bg-surface px-4 text-[13px] font-medium text-textPrimary shadow-none transition focus:border-primary',
      className,
    )}
    {...props}
  >
    {children}
  </select>
));

Select.displayName = 'Select';
