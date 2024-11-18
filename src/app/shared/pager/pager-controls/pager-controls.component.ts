import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-pager-controls',
  templateUrl: './pager-controls.component.html',
  styleUrls: ['./pager-controls.component.css']
})
export class PagerControlsComponent {
  @Input() pager: any = {}
  @Output() pageSetter: EventEmitter<number> = new EventEmitter<number>() 

  setPage(pages: number) {
    this.pageSetter.emit(pages)
  }
}
 