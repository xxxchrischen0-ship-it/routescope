import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';

/**
 * RouteScope Amplify Gen 2 backend.
 * Deployed with: npx ampx sandbox (dev) / ampx pipeline-deploy (CI, see amplify.yml)
 */
defineBackend({
  auth,
  data,
});
