
'use server';

import { suggestStrongPassword } from '@/ai/flows/suggest-strong-password';

export async function generatePasswordAction(purpose: string) {
  try {
    const { password } = await suggestStrongPassword({ purpose });
    if (!password) {
      throw new Error('No password was generated.');
    }
    return { success: true, password };
  } catch (error) {
    console.error('Password generation failed:', error);
    return { success: false, error: 'Failed to generate a password. Please try again.' };
  }
}
