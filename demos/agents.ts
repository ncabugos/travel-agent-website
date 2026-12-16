/**
 * demos/agents.ts
 * Demo slug to agent profile. Add a demo here and in demos/registry.ts.
 */
import type { MockAgent } from '@/lib/mock-data'
import { MOCK_AGENT } from './demo-agent/agent'
import { DEMO_T2_AGENT } from './t2-demo/agent'
import { DEMO_T3_AGENT } from './t3-demo/agent'
import { DEMO_YTC_AGENT } from './ytc-demo/agent'
import { DEMO_COAST_COMPASS_AGENT } from './coast-compass-demo/agent'
import { DEMO_LIDO_COLLECTIVE_AGENT } from './lido-collective/agent'
import { DEMO_CASA_SOLIS_AGENT } from './casa-solis/agent'

export const DEMO_AGENT_PROFILES: Record<string, MockAgent> = {
  'demo-agent': MOCK_AGENT,
  't2-demo': DEMO_T2_AGENT,
  't3-demo': DEMO_T3_AGENT,
  'ytc-demo': DEMO_YTC_AGENT,
  'coast-compass-demo': DEMO_COAST_COMPASS_AGENT,
  'lido-collective': DEMO_LIDO_COLLECTIVE_AGENT,
  'casa-solis': DEMO_CASA_SOLIS_AGENT,
}
