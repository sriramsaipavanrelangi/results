import { getEnvString, isDevEnvironment } from './utils/env';

const serviceWorkerPath = '/sw.js';

export function registerServiceWorker(): void {
  if (!('serviceWorker' in navigator) || isDevEnvironment()) {
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker.register(serviceWorkerPath).catch((error: unknown) => {
      if (getEnvString('REACT_APP_LOG_LEVEL') === 'debug') {
        console.warn('Service Worker registration failed', error);
      }
    });
  });
}
