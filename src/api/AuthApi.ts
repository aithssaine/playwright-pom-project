import { APIRequestContext, expect } from '@playwright/test';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  /** Retourne le token d'authentification */
  async createToken(username: string, password: string): Promise<string> {
    const response = await this.request.post('/auth', { data: { username, password } });
    expect(response.ok(), `POST /auth a échoué (${response.status()})`).toBeTruthy();
    const body = await response.json();
    expect(body.token, 'Le token est absent de la réponse').toBeTruthy();
    return body.token as string;
  }
}
