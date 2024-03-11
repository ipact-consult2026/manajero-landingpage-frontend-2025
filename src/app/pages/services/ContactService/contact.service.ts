import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {RentalRequest} from '../../models/rentalRequest';
import {Observable} from 'rxjs';
import {environment} from '../../../../environments/environment';
import {TranslateService} from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };
  constructor(private http: HttpClient) {
  }

  sendEmail(body:any) {
    return this.http.post(environment.apiRequest+'administration/rentalRequest/contact', body, this.httpOptions);
  }
}
