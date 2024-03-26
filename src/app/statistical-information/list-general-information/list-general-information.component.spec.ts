import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGeneralInformationComponent } from './list-general-information.component';

describe('ListGeneralInformationComponent', () => {
  let component: ListGeneralInformationComponent;
  let fixture: ComponentFixture<ListGeneralInformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListGeneralInformationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListGeneralInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
