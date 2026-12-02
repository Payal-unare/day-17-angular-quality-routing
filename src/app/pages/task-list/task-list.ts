import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../../services/task';

@Component({
  selector: 'app-task-list',
  imports: [RouterLink],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  private taskService = inject(Task);

  tasks = this.taskService.getAll();
}