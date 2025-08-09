import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsagedetailsComponent } from './usagedetails.component';

describe('UsagedetailsComponent', () => {
  let component: UsagedetailsComponent;
  let fixture: ComponentFixture<UsagedetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UsagedetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsagedetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
