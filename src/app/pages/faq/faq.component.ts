import { Component, OnInit } from '@angular/core';
import { FaqModel } from 'src/app/pcp-admin/faq/faq.model';
import { FaqService } from 'src/app/pcp-admin/faq/faq.service';

@Component({
  selector: 'pcp-faq',
  templateUrl: './faq.component.html',
})
export class FaqComponent implements OnInit {
  faqs: FaqModel[] = [];

  constructor(private faqService: FaqService) {}

  ngOnInit(): void {
    this.faqService.findAllFaqs().subscribe((response) => {
      this.faqs = response;
    });
  }
}
