import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {

  private apiUrl = 'http://localhost:5076/api/Tasks'; 

  constructor(private http: HttpClient) {}

  createTask(taskData: any): Observable<any> {
  
    return this.http.post(this.apiUrl, taskData);
  }
}