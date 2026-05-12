import { mockService } from './mockService';
import { resultsApi } from './resultsApi';
import { getEnvString } from '../../utils/env';

const useMockApi = getEnvString('REACT_APP_USE_MOCK_API', 'true') !== 'false';

export const apiService = useMockApi ? mockService : resultsApi;
export * from './types';
