import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; 
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-task-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './task-create.html',
  styleUrl: './task-create.css'
})
export class TaskCreate implements OnInit {
  Title: string = '';
  Description: string = '';
  StatusId: number = 1;
  PriorityId: number = 2;

  isEditMode: boolean = false; 
  taskIdToUpdate: number = 0;

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit(): void {
    const state = history.state;
    if (state && state.taskToEdit) {
      this.isEditMode = true;
      this.taskIdToUpdate = state.taskToEdit.Id;
      this.Title = state.taskToEdit.Title;
      this.Description = state.taskToEdit.Description;
      this.StatusId = state.taskToEdit.StatusId;
      this.PriorityId = state.taskToEdit.PriorityId;
    } else {
      this.resetForm();
    }
  }

  submitForm() {
    if (this.isEditMode) {
      this.updateTask();
    } else {
      this.createTask();
    }
  }

  updateTask() {
    const request = {
      ProcedureName: 'sp_Tasks_Update',
      Parameters: {
        Id: this.taskIdToUpdate,
        Title: this.Title,
        Description: this.Description || '',
        StatusId: Number(this.StatusId),
        PriorityId: Number(this.PriorityId)
      }
    };
    this.sendRequest(request);
  }

  createTask() {
    const request = {
      ProcedureName: 'sp_Tasks_Create',
      Parameters: {
        Title: this.Title,
        Description: this.Description || '',
        StatusId: Number(this.StatusId),
        PriorityId: Number(this.PriorityId)
      }
    };
    this.sendRequest(request);
  }

  sendRequest(request: any) {
    this.dataService.execute(request).subscribe({
      next: () => {
       
        this.router.navigate(['/task-list']); 
      },
      error: (err) => alert('שגיאה בשמירה')
    });
  }

  resetForm() {
    this.Title = '';
    this.Description = '';
    this.StatusId = 1;
    this.PriorityId = 2;
    this.isEditMode = false;
    history.replaceState({}, '');
  }
}