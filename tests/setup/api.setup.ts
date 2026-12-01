import { test as setup, expect } from '../../src/fixtures/fixtures';
import { SharedState } from '../../src/utils/sharedState';
import { env } from '../../src/config/env';

setup('Scénario 1 (API) : générer le token et le partager', async ({ authApi }) => {
  SharedState.clear();
  const token = await authApi.createToken(env.apiUser, env.apiPassword);
  expect(token.length).toBeGreaterThan(5);
  SharedState.set('authToken', token);
});
