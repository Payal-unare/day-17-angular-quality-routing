import { Injectable } from '@angular/core';

export interface TaskItem {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Task {
  tasks: TaskItem[] = [
    {
      id: 1,
      title: 'Waste Collection',
      description: 'Monitor and manage waste collection activities.',
      completed: false,
    },
    {
      id: 2,
      title: 'Water Conservation',
      description: 'Review water conservation initiatives.',
      completed: true,
    },
    {
      id: 3,
      title: 'Tree Plantation',
      description: 'Track tree plantation activities.',
      completed: false,
    },
  ];

  getAll(): TaskItem[] {
    return this.tasks;
  }

  getById(id: number): TaskItem | undefined {
    return this.tasks.find(task => task.id === id);
  }

  update(id: number, title: string): void {
    const task = this.getById(id);
    if (task) {
      task.title = title;
    }
  }
}