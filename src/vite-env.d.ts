/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly REACT_APP_API_URL: string;
  readonly REACT_APP_USE_MOCK_API: string;
  readonly REACT_APP_ENVIRONMENT: string;
  readonly REACT_APP_LOG_LEVEL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

