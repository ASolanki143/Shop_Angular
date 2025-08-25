import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceListCommponent } from './invoice-list.commponent';

describe('InvoiceListCommponent', () => {
  let component: InvoiceListCommponent;
  let fixture: ComponentFixture<InvoiceListCommponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceListCommponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoiceListCommponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
