import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TaskList } from './task-list';

describe('TaskList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskList],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(TaskList);
    expect(fixture.componentInstance).toBeTruthy();
  });
});