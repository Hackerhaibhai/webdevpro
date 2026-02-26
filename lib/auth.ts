import { cookies } from 'next/headers';
import { Role } from './types';

export async function getRoleFromCookie(): Promise<Role> {
  const role = (await cookies()).get('zappocart-role')?.value as Role | undefined;
  return role ?? 'customer';
}
