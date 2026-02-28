import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ServiceRequestService {
  private apiUrl = `${environment.apiUrl}/servicerequests`;

  constructor(private http: HttpClient) { }

  getAllServiceRequests(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getServiceRequestById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  getServiceRequestsByFilters(userId?: number, status?: string): Observable<any> {
    let params = new HttpParams();
    
    if (userId !== undefined) {
      params = params.set('userId', userId.toString());
    }
    
    if (status !== undefined && status !== '') {
      params = params.set('status', status);
    }
    
    return this.http.get(this.apiUrl, { params });
  }

  createServiceRequest(title: string, description: string, priority: string, createdByUserId: number): Observable<any> {
    const body = {
      title,
      description,
      priority,
      createdByUserId
    };
    return this.http.post(this.apiUrl, body);
  }

  updateServiceRequestStatus(id: number, status: string): Observable<any> {
    const body = { status };
    return this.http.put(`${this.apiUrl}/${id}`, body);
  }

  assignServiceRequest(id: number, assignedToUserId: number): Observable<any> {
    const body = { assignedToUserId };
    return this.http.put(`${this.apiUrl}/${id}`, body);
  }
}
