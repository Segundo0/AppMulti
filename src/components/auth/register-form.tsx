'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import Link from 'next/link';
import { useState, useTransition } from 'react';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import { generatePasswordAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { PasswordStrength } from './password-strength';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().optional(),
  password: z.string().min(1, { message: 'Password is required.' }),
});

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isGenerating, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', phone: '', password: '' },
    mode: 'onChange',
  });

  const passwordValue = form.watch('password');

  const handleGeneratePassword = () => {
    startTransition(async () => {
      const result = await generatePasswordAction('account');
      if (result.success && result.password) {
        form.setValue('password', result.password, {
          shouldValidate: true,
          shouldDirty: true,
        });
        toast({
          title: 'Password Generated & Copied',
          description: 'A new secure password has been filled in.',
        });
        navigator.clipboard.writeText(result.password);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Registration Submitted',
      description: 'In a real app, your account would be created!',
    });
  }

  return (
    <Card className="w-full border-2 border-border/50 shadow-lg">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="name@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Phone Number (Optional)</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="(123) 456-7890" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        {...field}
                        className="pr-20"
                      />
                    </FormControl>
                    <div className="absolute inset-y-0 right-0 flex items-center">
                       <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={handleGeneratePassword}
                        disabled={isGenerating}
                        className="h-full w-10 text-primary hover:bg-transparent"
                        aria-label="Generate strong password"
                      >
                        <Sparkles className={isGenerating ? 'animate-spin h-5 w-5' : 'h-5 w-5'} />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowPassword(!showPassword)}
                        className="h-full w-10 text-muted-foreground hover:bg-transparent"
                         aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </Button>
                    </div>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <PasswordStrength password={passwordValue} />

            <Button type="submit" className="w-full" disabled={isGenerating}>
              Create Account
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex justify-center p-6 pt-0">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link
            href="/"
            className="font-medium text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-ring rounded-sm"
          >
            Log in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
