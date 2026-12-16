import { tenantLlmsResponse } from '@/lib/tenant-llms'

export const revalidate = 3600

/**
 * Per-tenant llms.txt. Middleware rewrites `https://<vanity>/llms.txt` to
 * `/frontend/<agentId>/llms.txt`, so each advisor's domain serves its own file.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = await params
  return tenantLlmsResponse(agentId, 'frontend')
}
