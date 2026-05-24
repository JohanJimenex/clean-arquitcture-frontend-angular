import { InjectionToken } from '@angular/core';

import { AppConfig } from './app-config';

export const ENVIRONMENT = new InjectionToken<AppConfig>('ENVIRONMENT');
