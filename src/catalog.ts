import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-ai-cost-anomaly-detector';
export const AWS_SERVICE_FOCUS = 'AWS Cost Explorer and Amazon Bedrock';
export const DOMAIN = 'ai-finops';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'daily-baseline', weight: 35, requiredTags: ["baseline","daily"] },
  { name: 'token-ceiling', weight: 25, requiredTags: ["tokens","budget"] },
  { name: 'owner-attribution', weight: 25, requiredTags: ["owner","tagging"] },
  { name: 'auto-remediation', weight: 15, requiredTags: ["remediation"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
