import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SocialLinks } from '../../models/SocialLinks';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class SocialLinksService {


  baseUrl = environment.apiRequest + 'administration/api/social-links';


  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
    withCredentials: false,
  };

  constructor(private http: HttpClient) { }

  getAllSocialLinks(): Observable<SocialLinks[]> {
    return this.http.get<SocialLinks[]>(`${this.baseUrl}/getAllSocialLinks`);
  }

  getSocialLinksById(id: string): Observable<SocialLinks> {
    return this.http.get<SocialLinks>(`${this.baseUrl}/${id}`);
  }

  createSocialLinks(socialLinks: SocialLinks): Observable<SocialLinks> {
    return this.http.post<SocialLinks>(`${this.baseUrl}/createSocialLinks`, socialLinks);
  }

  updateSocialLinks(id: string, updatedSocialLinks: SocialLinks): Observable<SocialLinks> {
    return this.http.put<SocialLinks>(`${this.baseUrl}/updateSocialLinks/${id}`, updatedSocialLinks);
  }

  deleteSocialLinks(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/deleteSocialLinks/${id}`);
  }


 /* getSocialLinksByUserId(userId: string): Observable<SocialLinks[]> {
    return this.http.get<SocialLinks[]>(`${this.baseUrl}/getSocialLinksByUserId/${userId}`);
  }*/


  getSocialLinksByUserId(userId: string): Observable<SocialLinks[]> {
    return this.http.get<SocialLinks[]>(`${this.baseUrl}/getSocialLinksByUserId/${userId}`);
}

  
  

}
