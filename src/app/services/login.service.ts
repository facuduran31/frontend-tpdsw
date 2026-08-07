import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private apiURL = environment.url + '/api/login';

  constructor(private http: HttpClient) {}

  verifyToken(): Observable<any> {
    return this.http.get<any>(this.apiURL + '/verify');
  }

  login(email: string, password: string): Observable<any> {
    const credentials = { email, password };
    return this.http.post<any>(this.apiURL, credentials);
  }
}
