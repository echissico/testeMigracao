import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CodeEmitterService {

  private codeSource = new BehaviorSubject<string>('');
  private hideDelegatinSelectSource = new BehaviorSubject<boolean>(false);
  
  currentCode = this.codeSource.asObservable();
  currentHideDelegationOption = this.hideDelegatinSelectSource.asObservable();

  changeCode(code: string) {
    this.codeSource.next(code);
  }
  changeHideDelegationOption(option: boolean){
    this.hideDelegatinSelectSource.next(option);
  }
}