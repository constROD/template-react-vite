import * as React from 'react';

import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

const BaseInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
BaseInput.displayName = 'BaseInput';

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, required, ...props }, ref) => {
    if (label) {
      return (
        <div className="flex flex-col gap-2">
          <label
            htmlFor={props.id ?? label}
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
          <BaseInput
            ref={ref}
            className={cn(className, error && 'border-red-500')}
            type={type}
            {...props}
            id={props.id ?? label}
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
      );
    }

    return <BaseInput ref={ref} className={className} type={type} {...props} />;
  }
);
Input.displayName = 'Input';

export { Input };
