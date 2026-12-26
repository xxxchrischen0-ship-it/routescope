import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

/**
 * CheckReport: one network health-check result.
 * - Owner can create/read/update/delete their own reports (history sync).
 * - A report with shared=true is readable by guests (public share link),
 *   which replaces the current URL-hash encoding after deployment.
 * The full report payload is stored as JSON so the browser-side
 * check format can evolve without schema migrations.
 */
const schema = a.schema({
  CheckReport: a
    .model({
      score: a.integer().required(),
      egressIp: a.string(),
      shared: a.boolean().default(false),
      payload: a.json().required(), // { rtc, dns, lat, tips, ts }
    })
    .authorization((allow) => [
      allow.owner(),
      allow.guest().to(['read']),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
