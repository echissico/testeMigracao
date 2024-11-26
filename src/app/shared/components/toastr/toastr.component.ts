import { animate, style, transition, trigger } from '@angular/animations';
import { AfterViewInit, Component, OnDestroy, TemplateRef, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ToastrService } from './toastr.service';

const enterTransition = transition(':enter', [
  style({
    opacity: 0
  }),
  animate('.5s ease-in', style({
    opacity: 1
  }))
]);

const leaveTrans = transition(':leave', [
  style({
    opacity: 1
  }),
  animate('.5s ease-out', style({
    opacity: 0
  }))
])

const fadeIn = trigger('fadeIn', [
  enterTransition
]);

const fadeOut = trigger('fadeOut', [
  leaveTrans
]);

@Component({
  selector: 'app-toastr',
  templateUrl: './toastr.component.html',
  styleUrls: ['./toastr.component.scss'],
  animations: [
    fadeIn,
    fadeOut
  ]
})
export class ToastrComponent implements AfterViewInit, OnDestroy {
  success = "#009944";
  error = "#cf000f";
  warning = "#f0541e";
  info = "#f0541a"

  show = false;
  backgroundColor = this.success;

  message: string;
  toastType: string;

  @ViewChild('toast', { read: TemplateRef }) template: TemplateRef<any>;

  private destroy$: Subject<void> = new Subject();

  constructor(
    private toastrService: ToastrService,
  ) { }

  onClose() {
    this.show = false;
  }

  ngAfterViewInit(): void {
    this.toastrService.showToast$.pipe(takeUntil(this.destroy$)).subscribe(
      (response) => {
        this.message = response.message

        this.backgroundColor = response.type == 'success' ? this.success : this.error;

        this.show = true;

        setTimeout(() => {
          this.show = false;
        }, 5000);
      }
    );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
