'use client';

import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { CheckCircle, XCircle } from 'lucide-react';
import { useMemo } from 'react';

interface PasswordStrengthProps {
  password?: string;
}

const requirements = [
  { re: /.{12,}/, label: 'At least 12 characters' },
  { re: /[A-Z]/, label: 'One uppercase letter' },
  { re: /[a-z]/, label: 'One lowercase letter' },
  { re: /\d/, label: 'One number' },
  { re: /[^A-Za-z0-9]/, label: 'One special character' },
];

export function PasswordStrength({ password = '' }: PasswordStrengthProps) {
  const strength = useMemo(() => {
    if (!password) return 0;
    return requirements.filter((r) => r.re.test(password)).length;
  }, [password]);

  const strengthPercentage = (strength / requirements.length) * 100;

  if (!password) {
    return null;
  }
  
  return (
    <div className="space-y-3 pt-2">
      <Progress value={strengthPercentage} className="h-2 [&>div]:bg-primary" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
        {requirements.map((req) => (
          <div key={req.label} className="flex items-center text-sm">
            {req.re.test(password) ? (
              <CheckCircle className="mr-2 h-4 w-4 text-accent" />
            ) : (
              <XCircle className="mr-2 h-4 w-4 text-muted-foreground" />
            )}
            <span
              className={cn(
                req.re.test(password)
                  ? 'text-foreground'
                  : 'text-muted-foreground'
              )}
            >
              {req.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
