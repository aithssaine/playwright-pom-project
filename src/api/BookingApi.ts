import { APIRequestContext, APIResponse } from '@playwright/test';

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
}

export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  private headers(token?: string) {
    return {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Cookie: `token=${token}` } : {}),
    };
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking, headers: this.headers() });
  }

  getById(id: string | number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`, { headers: this.headers() });
  }

  /** Nécessite le token produit par le scénario d'authentification */
  update(id: string | number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: this.headers(token) });
  }

  /** Nécessite le token produit par le scénario d'authentification */
  delete(id: string | number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.headers(token) });
  }
}
