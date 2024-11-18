import { Injectable, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Injectable()
export class ToastrService implements OnDestroy {
 
    private destroy$: Subject<void> = new Subject();
    private show$: Subject<any> = new Subject();


    showToast$: Observable<any> = this.show$.pipe(takeUntil(this.destroy$));

    constructor() { }

    success(message: string) {
        (new Observable(observer => this.show$.next({message: message, type: "success"}))).subscribe();
    }

    error(message: string) {
        (new Observable(observer => this.show$.next({message: message, type: "error"}))).subscribe();
    }

      /** show warning toast */

    warning(message: string) {
        (new Observable(observer => this.show$.next({message: message, type: "warning"}))).subscribe();
    }

    info(message: string) {
        (new Observable(observer => this.show$.next({message: message, type: "info"}))).subscribe();
    }

  

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }
}
