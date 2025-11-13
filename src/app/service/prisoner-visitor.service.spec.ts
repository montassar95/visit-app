import { TestBed } from '@angular/core/testing';

import { PrisonerVisitorService } from './prisoner-visitor.service';

describe('PrisonerVisitorService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PrisonerVisitorService = TestBed.get(PrisonerVisitorService);
    expect(service).toBeTruthy();
  });
});
