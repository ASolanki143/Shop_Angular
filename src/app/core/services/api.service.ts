import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';

const BASE_URL = 'http://localhost:5283/api'
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);

  get<T>(path : string,params? : any) : Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(`${BASE_URL}/${path}`,{params,withCredentials : true});
  }

  post<T>(path : string, body : any) : Observable<ApiResponse<T>>{
    return this.http.post<ApiResponse<T>>(`${BASE_URL}/${path}`,body, {withCredentials : true});
  }

  put<T>(path: string, body: any): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(`${BASE_URL}/${path}`, body, { withCredentials: true });
  }
  
  delete<T>(path: string): Observable<ApiResponse<T>> {
    return this.http.delete<ApiResponse<T>>(`${BASE_URL}/${path}`, { withCredentials: true });
  }

  patch<T>(path : string, body : any) : Observable<ApiResponse<T>>{
    return this.http.patch<ApiResponse<T>>(`${BASE_URL}/${path}`,body, {withCredentials : true});
  }
}
