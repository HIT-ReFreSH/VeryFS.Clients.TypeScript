export interface VeryFsClientOptions {
  baseUrl: string;
  token?: string;
}

export class VeryFsClient {
  private readonly baseUrl: string;
  private readonly token?: string;

  constructor(options: VeryFsClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, "");
    this.token = options.token;
  }

  async health(): Promise<unknown> {
    const response = await fetch(`${this.baseUrl}/health`, {
      headers: this.token ? { Authorization: `Bearer ${this.token}` } : undefined
    });
    if (!response.ok) {
      throw new Error(`VeryFS health request failed: ${response.status}`);
    }
    return response.json();
  }
}
