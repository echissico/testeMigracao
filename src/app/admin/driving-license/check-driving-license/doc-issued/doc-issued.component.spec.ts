import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocIssuedComponent } from './doc-issued.component';

describe('DocIssuedComponent', () => {
  let component: DocIssuedComponent;
  let fixture: ComponentFixture<DocIssuedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DocIssuedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DocIssuedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
