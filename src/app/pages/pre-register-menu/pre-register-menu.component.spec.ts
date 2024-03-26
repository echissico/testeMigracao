import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreRegisterMenuComponent } from './pre-register-menu.component';

describe('PreRegisterMenuComponent', () => {
  let component: PreRegisterMenuComponent;
  let fixture: ComponentFixture<PreRegisterMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreRegisterMenuComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreRegisterMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
