import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'pcp-footer-widget',
  templateUrl: './footer-widget.component.html'
})
export class FooterWidgetComponent implements OnInit {

  @Input() title: string = 'INATRO';

  constructor() { }

  ngOnInit(): void {
  }

}
