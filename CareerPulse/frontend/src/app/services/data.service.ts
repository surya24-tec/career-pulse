import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { News, ItJob, GovJob } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private http: HttpClient) { }

  // ── News ──
  getNews(language?: string, category?: string): Observable<News[]> {
    let params = new HttpParams();
    if (language) params = params.set('language', language);
    if (category) params = params.set('category', category);
    return this.http.get<News[]>(`${environment.apiUrl}/news`, { params });
  }

  searchNews(q: string): Observable<News[]> {
    return this.http.get<News[]>(`${environment.apiUrl}/news/search?q=${q}`);
  }

  createNews(news: News): Observable<News> {
    return this.http.post<News>(`${environment.apiUrl}/news`, news);
  }

  deleteNews(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/news/${id}`);
  }

  // ── IT Jobs ──
  getItJobs(role?: string, location?: string, experience?: string): Observable<ItJob[]> {
    let params = new HttpParams();
    if (role) params = params.set('role', role);
    if (location) params = params.set('location', location);
    if (experience) params = params.set('experience', experience);
    return this.http.get<ItJob[]>(`${environment.apiUrl}/it-jobs`, { params });
  }

  searchItJobs(q: string): Observable<ItJob[]> {
    return this.http.get<ItJob[]>(`${environment.apiUrl}/it-jobs/search?q=${q}`);
  }

  createItJob(job: ItJob): Observable<ItJob> {
    return this.http.post<ItJob>(`${environment.apiUrl}/it-jobs`, job);
  }

  deleteItJob(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/it-jobs/${id}`);
  }

  // ── Govt Jobs ──
  getGovJobs(qualification?: string, state?: string): Observable<GovJob[]> {
    let params = new HttpParams();
    if (qualification) params = params.set('qualification', qualification);
    if (state) params = params.set('state', state);
    return this.http.get<GovJob[]>(`${environment.apiUrl}/govt-jobs`, { params });
  }

  searchGovJobs(q: string): Observable<GovJob[]> {
    return this.http.get<GovJob[]>(`${environment.apiUrl}/govt-jobs/search?q=${q}`);
  }

  createGovJob(job: GovJob): Observable<GovJob> {
    return this.http.post<GovJob>(`${environment.apiUrl}/govt-jobs`, job);
  }

  deleteGovJob(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/govt-jobs/${id}`);
  }

  getRoadmap(role: string): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/roadmap?role=${encodeURIComponent(role)}`);
  }

  
  // ── Auth ──
  register(user: any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/register`, user);
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/auth/login`, credentials);
  }
}
