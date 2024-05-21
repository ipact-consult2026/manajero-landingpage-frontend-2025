import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {RentalRequest} from '../../models/rentalRequest';
import {Observable} from 'rxjs';
import {environment} from '../../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class RentalRequestService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
    withCredentials: true,
  };

  constructor(private http: HttpClient) { }
  const headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });
  sendRequest(user:RentalRequest): Observable<RentalRequest> {
    return this.http.post<RentalRequest>(environment.apiRequest+'administration/rentalRequest/sendRequest', user, this.httpOptions, { headers, withCredentials: true });
  }
}
