import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {FAQ} from '../../models/FAQ';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root',
})
export class FAQService {


  baseUrl = environment.apiRequest + 'administration/api/faqs';

  constructor(private http: HttpClient) { }

  getAllFAQs(): Observable<FAQ[]> {
    return this.http.get<FAQ[]>(this.baseUrl);
  }

  getFAQById(id: string): Observable<FAQ> {
    return this.http.get<FAQ>(`${this.baseUrl}/${id}`);
  }

  createFAQ(faq: FAQ): Observable<FAQ> {
    return this.http.post<FAQ>(this.baseUrl, faq);
  }

  updateFAQ(id: string, updatedFAQ: FAQ): Observable<FAQ> {
    return this.http.put<FAQ>(`${this.baseUrl}/${id}`, updatedFAQ);
  }

  deleteFAQ(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getFAQByUserId(userId: string): Observable<FAQ> {
    return this.http.get<FAQ>(`${this.baseUrl}/user/${userId}`);
  }
}
