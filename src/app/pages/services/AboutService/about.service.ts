import { Injectable } from '@angular/core';
import {environment} from '../../../../environments/environment';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';
import { About } from '../../models/About';


@Injectable({
  providedIn: 'root'
})
export class AboutService {

  private baseUrl =  environment.apiRequest+'about';
 
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };
  constructor(private http: HttpClient) { }

  saveAbout(about: About): Observable<About> {
    return this.http.post<About>(this.baseUrl, about);
  }

  getAboutById(id: string): Observable<About> {
    return this.http.get<About>(`${this.baseUrl}/${id}`);
  }

  getAllAbouts(): Observable<About[]> {
    return this.http.get<About[]>(this.baseUrl);
  }

  updateAbout(id: string, about: About): Observable<About> {
    return this.http.put<About>(`${this.baseUrl}/${id}`, about);
  }

  deleteAbout(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}