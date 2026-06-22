import type { AstroCookies } from 'astro';
import type { ModuleProps, ViewContext } from '@platform/module-contracts';

interface SessionClaims {
  userId: string;
  businessId: string;
  role: ModuleProps['role'];
}

/**
 * Reads the root-domain session cookie (Domain=.business.com) set at login,
 * verifies it, and projects it into the strict ModuleProps contract that
 * gets handed down to whichever remote module is mounted on the page.
 */
export async function getModulePropsFromSession(
  cookies: AstroCookies,
  viewContext: ViewContext,
): Promise<ModuleProps> {
  const session = cookies.get('session')?.value;
  if (!session) {
    throw new Error('No active session cookie found for *.business.com');
  }

  const claims = await verifySessionJwt(session);

  return {
    businessId: claims.businessId,
    userId: claims.userId,
    role: claims.role,
    viewContext,
    auth: {
      accessToken: await issueShortLivedAccessToken(claims),
      expiresAt: Date.now() + 5 * 60 * 1000,
    },
  };
}

async function verifySessionJwt(_token: string): Promise<SessionClaims> {
  // Replace with real JWT verification (e.g. jose) against the host's signing key.
  throw new Error('verifySessionJwt not implemented');
}

async function issueShortLivedAccessToken(_claims: SessionClaims): Promise<string> {
  // Replace with a real token-exchange call to the auth service.
  throw new Error('issueShortLivedAccessToken not implemented');
}
