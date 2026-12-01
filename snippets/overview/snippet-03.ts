import { Glean } from '@gleanwork/api-client';
import type { SDKOptions } from '@gleanwork/api-client';
import type { XGleanOptions } from '@gleanwork/api-client/hooks/x-glean-options.js';

const opts = {
  apiToken: process.env['GLEAN_API_TOKEN'] ?? '',
  serverURL: 'https://your-instance-be.glean.com',
  includeBeta: true,
} satisfies SDKOptions & XGleanOptions;

const glean = new Glean(opts);
