export interface AppConfig {
  apiBaseUrl: string;
  useMocks: boolean;
  authToken: string;
}

export const APP_CONFIG: AppConfig = {
  apiBaseUrl: '/api',
  useMocks: true,
  authToken: 'demo-token'
};
