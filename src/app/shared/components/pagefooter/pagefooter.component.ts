import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pagefooter',
  templateUrl: './pagefooter.component.html'
})
export class PagefooterComponent implements OnInit {

  year: Date =  new Date();
  constructor() { }

  ngOnInit(): void {
  }

}
