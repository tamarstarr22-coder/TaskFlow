import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'http://localhost:5011/api/exec';

  constructor(private http: HttpClient) { }


  execute(payload: any): Observable<any> {
    console.log('מנסה לשלוח נתונים לכתובת:', this.apiUrl); 
    return this.http.post(this.apiUrl, payload);
  }
}