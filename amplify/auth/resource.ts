import { defineAuth } from '@aws-amplify/backend';

/**
 * Email/password sign-in (Amazon Cognito user pool).
 * Frontend wiring (replace the demo Auth adapter in index.html):
 *   import { Amplify } from 'aws-amplify';
 *   import outputs from '../amplify_outputs.json';
 *   Amplify.configure(outputs);
 *   import { signIn, signUp, signOut, getCurrentUser } from 'aws-amplify/auth';
 */
export const auth = defineAuth({
  loginWith: {
    email: true,
  },
});
