import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthUser } from '../../models/AuthUser';
import { RentalRequest } from '../../models/rentalRequest';
import { BehaviorSubject } from 'rxjs';
import { VerificationCode } from '../../models/VerificationCode';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  //public showJoinUsFormSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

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
  verifyCode(Verification: VerificationCode): Observable<any> {
    return this.http.post(environment.apiRequest + 'administration/rentalRequest/verifyCode', Verification, this.httpOptions);
  }

}
