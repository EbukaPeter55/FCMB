import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface SignupResponse {
  name: string;
  job: string;
  id: string;
  createdAt: string;
}

import { BASE_URL, API_KEY } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SignupService {
  private readonly url = (BASE_URL || '').replace(/\/+$/, '') + '/users';

  constructor(private http: HttpClient) {}

  createUser(name: string, job: string): Observable<SignupResponse> {
    const body = { name, job };
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'x-api-key': API_KEY || ''
    });

    return this.http.post<SignupResponse>(this.url, body, { headers }).pipe(
      map((res) => res as SignupResponse),
      catchError((err) => {
        const message = err?.error?.message || 'Failed to create user. Please try again.';
        return throwError(() => new Error(message));
      })
    );
  }
}
