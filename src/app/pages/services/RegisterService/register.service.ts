import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthUser } from '../../models/AuthUser';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };


  constructor(private http: HttpClient) { }



  register(auth : AuthUser): Observable<AuthUser> {
    return this.http.post<AuthUser>(environment.apiRegister+'api/auth/signup' ,auth, this.httpOptions);
  }

  validateToken(token : string): Observable<boolean> {
    return this.http.get<boolean>(environment.apiRegister+'api/auth/validateToken/'+token , this.httpOptions);
  }

  refreshToken(email: string) {
    return this.http.get(environment.apiRegister+'api/auth/generateToken/'+email , this.httpOptions);
  }
  verifyCode(codeVerification: string): Observable<any> {
    return this.http.post(environment.apiRequest + 'administration/rentalRequest/verifyCode', { codeVerification }, this.httpOptions);
  }
  regenerateVerificationCode(email: string): Observable<any> {
    const params = new HttpParams().set('email', email);
    return this.http.post('http://localhost:8092/administration/rentalRequest/regenerateCode', null, { params , responseType: 'text' });
  }

}
