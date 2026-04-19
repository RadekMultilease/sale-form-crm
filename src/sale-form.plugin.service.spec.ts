import { TestBed } from '@angular/core/testing';

import { SaleFormPluginService } from './sale-form.plugin.service';

describe('OptionsPluginService', () => {
  let service: SaleFormPluginService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaleFormPluginService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
