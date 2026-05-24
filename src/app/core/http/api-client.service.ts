import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ENVIRONMENT } from '../config/environment.token';

@Injectable({
  providedIn: 'root'
})
export class ApiClientService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ENVIRONMENT);

  public get<T>(path: string): Observable<T> {
    return this.http.get<T>(this.buildUrl(path));
  }

  public post<TResponse, TPayload>(path: string, payload: TPayload): Observable<TResponse> {
    return this.http.post<TResponse>(this.buildUrl(path), payload);
  }

  public patch<TResponse, TPayload>(path: string, payload: TPayload): Observable<TResponse> {
    return this.http.patch<TResponse>(this.buildUrl(path), payload);
  }

  private buildUrl(path: string): string {
    return `${this.config.apiBaseUrl}/${path.replace(/^\//, '')}`;
  }
}
