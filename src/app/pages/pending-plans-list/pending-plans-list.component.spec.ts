import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingPlansListComponent } from './pending-plans-list.component';

describe('PendingPlansListComponent', () => {
  let component: PendingPlansListComponent;
  let fixture: ComponentFixture<PendingPlansListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PendingPlansListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendingPlansListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
