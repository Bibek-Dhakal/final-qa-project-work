import { APIRequestContext, APIResponse } from '@playwright/test';

export class ReqResService {
  private readonly request: APIRequestContext;
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor(request: APIRequestContext, baseUrl: string, apiKey: string) {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.apiKey = apiKey;
  }

  private buildHeaders(includeApiKey = true, customKey?: string): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'User-Agent': 'playwright-qa-capstone/1.0',
    };

    if (includeApiKey) {
      headers['x-api-key'] = customKey ?? this.apiKey;
    }

    return headers;
  }

  async listUsers(page = 2): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}/api/users`, {
      params: { page },
      headers: this.buildHeaders(true),
    });
  }

  async getSingleUser(userId: number): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}/api/users/${userId}`, {
      headers: this.buildHeaders(true),
    });
  }

  async createUser(payload: { name: string; job: string }, options?: { omitKey?: boolean; overrideKey?: string }): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}/api/users`, {
      headers: this.buildHeaders(!options?.omitKey, options?.overrideKey),
      data: payload,
    });
  }

  async updateUserPut(userId: number, payload: { name: string; job: string }): Promise<APIResponse> {
    return this.request.put(`${this.baseUrl}/api/users/${userId}`, {
      headers: this.buildHeaders(true),
      data: payload,
    });
  }

  async updateUserPatch(userId: number, payload: { job: string }): Promise<APIResponse> {
    return this.request.patch(`${this.baseUrl}/api/users/${userId}`, {
      headers: this.buildHeaders(true),
      data: payload,
    });
  }

  async deleteUser(userId: number): Promise<APIResponse> {
    return this.request.delete(`${this.baseUrl}/api/users/${userId}`, {
      headers: this.buildHeaders(true),
    });
  }

  async register(payload: { email: string; password?: string }): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}/api/register`, {
      headers: this.buildHeaders(true),
      data: payload,
    });
  }

  async login(payload: { email: string; password?: string }): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}/api/login`, {
      headers: this.buildHeaders(true),
      data: payload,
    });
  }

  async listCollectionRecords(
    collection = 'products',
    options?: { omitKey?: boolean; overrideKey?: string }
  ): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}/api/collections/${collection}/records`, {
      headers: this.buildHeaders(!options?.omitKey, options?.overrideKey),
    });
  }
}