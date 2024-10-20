import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CodeEmitterService {

  private codeSource = new BehaviorSubject<string>('');
  currentCode = this.codeSource.asObservable();

  changeCode(code: string) {
    this.codeSource.next(code);
  }
}