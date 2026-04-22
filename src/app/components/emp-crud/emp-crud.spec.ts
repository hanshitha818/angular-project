import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpCrud } from './emp-crud';

describe('EmpCrud', () => {
  let component: EmpCrud;
  let fixture: ComponentFixture<EmpCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpCrud],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpCrud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
