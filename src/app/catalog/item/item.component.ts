import { Component, OnInit, Input } from '@angular/core';
import { ItemModel } from '../catalog.model';

@Component({
  selector: 'pcp-item',
  templateUrl: './item.component.html',
})
export class ItemComponent implements OnInit {
  @Input() item: ItemModel;

  constructor() {}

  ngOnInit(): void {}
}
