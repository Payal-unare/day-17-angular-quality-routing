import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { unsavedChangesGuard, CanLeavePage } from './unsaved-changes-guard';

describe('unsavedChangesGuard', () => {
  const route = {} as ActivatedRouteSnapshot;
  const currentState = {} as RouterStateSnapshot;
  const nextState = {} as RouterStateSnapshot;

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('allows navigation when the component allows leaving', () => {
    const component: CanLeavePage = {
      canDeactivate: () => true,
    };

    const result = TestBed.runInInjectionContext(() =>
      unsavedChangesGuard(component, route, currentState, nextState)
    );

    expect(result).toBe(true);
  });

  it('blocks navigation when the component blocks leaving', () => {
    const component: CanLeavePage = {
      canDeactivate: () => false,
    };

    const result = TestBed.runInInjectionContext(() =>
      unsavedChangesGuard(component, route, currentState, nextState)
    );

    expect(result).toBe(false);
  });
});