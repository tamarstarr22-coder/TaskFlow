import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../services/data.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  allTasks: any[] = [];
  tasks: any[] = [];
  isLoading: boolean = true; 

  searchTerm: string = '';
  filterStatus: number = 0;
  filterPriority: number = 0;

  constructor(
    private dataService: DataService, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading = true;
    const request = { ProcedureName: 'sp_Tasks_GetAll', Parameters: {} };

    this.dataService.execute(request).subscribe({
      next: (data) => {
        this.allTasks = data || []; 
        this.applyFilters(); 
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('שגיאה בטעינה:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  applyFilters() {
    this.tasks = this.allTasks.filter(task => {
      const matchesName = task.Title.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = this.filterStatus == 0 || task.StatusId == this.filterStatus;
      const matchesPriority = this.filterPriority == 0 || task.PriorityId == this.filterPriority;

      return matchesName && matchesStatus && matchesPriority;
    });
  }

  deleteTask(task: any) {
    if(!confirm('למחוק את המשימה?')) return;
    const request = { ProcedureName: 'sp_Tasks_Delete', Parameters: { Id: task.Id } };
    this.dataService.execute(request).subscribe({ next: () => this.loadTasks() });
  }

  editTask(task: any) {
    this.router.navigate(['/new'], { state: { taskToEdit: task } });
  }

  getStatusText(id: number) {
    const statuses: any = { 1: 'לביצוע', 2: 'בתהליך', 3: 'הושלם' };
    return statuses[id] || 'לא ידוע';
  }

  getPriorityText(id: number) {
    const priorities: any = { 1: 'נמוכה', 2: 'בינונית', 3: 'גבוהה' };
    return priorities[id] || '';
  }

  getPriorityClass(id: number) {
    const classes: any = { 1: 'priority-low', 2: 'priority-medium', 3: 'priority-high' };
    return classes[id] || '';
  }
}