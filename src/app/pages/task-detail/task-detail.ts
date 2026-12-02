import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Task, TaskItem } from '../../services/task';

@Component({
  selector: 'app-task-detail',
  imports: [FormsModule, RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail {
  private route = inject(ActivatedRoute);
  private taskService = inject(Task);

  task?: TaskItem;
  editedTitle = '';
  originalTitle = '';

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task = this.taskService.getById(id);

    if (this.task) {
      this.editedTitle = this.task.title;
      this.originalTitle = this.task.title;
    }
  }

  save(): void {
    if (this.task && this.editedTitle.trim()) {
      this.taskService.update(this.task.id, this.editedTitle.trim());
      this.originalTitle = this.editedTitle.trim();
    }
  }

  canDeactivate(): boolean {
    if (this.editedTitle !== this.originalTitle) {
      return confirm('You have unsaved changes. Leave this page?');
    }

    return true;
  }
}