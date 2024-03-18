import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {RentalRequest} from '../../models/rentalRequest';
import {Observable} from 'rxjs';
import {environment} from '../../../../environments/environment';
import {TranslateService} from '@ngx-translate/core';
import { propertyContact } from '../../models/propertyContact';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  url = environment.administrationUrl+"contacts";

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

  getAllContacts(): Observable<propertyContact[]> {
    return this.http.get<propertyContact[]>(this.url);
  }

  getContactById(id: string): Observable<propertyContact> {
    const url = `${this.url}/${id}`;
    return this.http.get<propertyContact>(url);
  }

  createContact(contact: propertyContact): Observable<propertyContact> {
    return this.http.post<propertyContact>(this.url, contact);
  }

  updateContact(id: string, contact: propertyContact): Observable<propertyContact> {
    const url = `${this.url}/${id}`;
    return this.http.put<propertyContact>(url, contact);
  }

  deleteContact(id: string): Observable<void> {
    const url = `${this.url}/${id}`;
    return this.http.delete<void>(url);
  }
}
