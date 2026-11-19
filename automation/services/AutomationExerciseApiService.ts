import { APIRequestContext } from '@playwright/test';
import { AeUserPayload } from '../test-data/userFactory';

export interface AeApiResponse {
  responseCode: number;
  message?: string;
  products?: Array<{
    id: number;
    name: string;
    price: string;
    brand: string;
    category: {
      usertype: { usertype: string };
      category: string;
    };
  }>;
}

export class AutomationExerciseApiService {
  private readonly request: APIRequestContext;
  private readonly baseUrl: string;

  constructor(request: APIRequestContext, baseUrl = 'https://automationexercise.com') {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  private async parseJsonBody(rawText: string): Promise<AeApiResponse> {
    return JSON.parse(rawText) as AeApiResponse;
  }

  async createAccount(user: AeUserPayload): Promise<{ httpStatus: number; body: AeApiResponse }> {
    const response = await this.request.post(`${this.baseUrl}/api/createAccount`, {
      form: { ...user },
    });
    const body = await this.parseJsonBody(await response.text());
    return { httpStatus: response.status(), body };
  }

  async deleteAccount(email: string, password: string): Promise<{ httpStatus: number; body: AeApiResponse }> {
    const response = await this.request.delete(`${this.baseUrl}/api/deleteAccount`, {
      form: { email, password },
    });
    const body = await this.parseJsonBody(await response.text());
    return { httpStatus: response.status(), body };
  }

  async verifyLogin(email: string, password: string): Promise<{ httpStatus: number; body: AeApiResponse }> {
    const response = await this.request.post(`${this.baseUrl}/api/verifyLogin`, {
      form: { email, password },
    });
    const body = await this.parseJsonBody(await response.text());
    return { httpStatus: response.status(), body };
  }

  async verifyLoginWithoutEmail(password: string): Promise<{ httpStatus: number; body: AeApiResponse }> {
    const response = await this.request.post(`${this.baseUrl}/api/verifyLogin`, {
      form: { password },
    });
    const body = await this.parseJsonBody(await response.text());
    return { httpStatus: response.status(), body };
  }

  async getProductsList(): Promise<{ httpStatus: number; body: AeApiResponse }> {
    const response = await this.request.get(`${this.baseUrl}/api/productsList`);
    const body = await this.parseJsonBody(await response.text());
    return { httpStatus: response.status(), body };
  }

  async searchProduct(keyword: string): Promise<{ httpStatus: number; body: AeApiResponse }> {
    const response = await this.request.post(`${this.baseUrl}/api/searchProduct`, {
      form: { search_product: keyword },
    });
    const body = await this.parseJsonBody(await response.text());
    return { httpStatus: response.status(), body };
  }
}