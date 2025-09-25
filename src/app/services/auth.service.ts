import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  // Uses the ReqRes test API
  login(email: string, password: string): Promise<{ token: string }> {
    return firstValueFrom(
      this.http.post<{ token: string }>('https://reqres.in/api/login', { email, password })
    );
  }
}
