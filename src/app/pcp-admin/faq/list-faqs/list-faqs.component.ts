import { Component, OnInit } from '@angular/core';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { FaqModel } from '../faq.model';
import { FaqService } from '../faq.service';

@Component({
  selector: 'app-list-faqs',
  templateUrl: './list-faqs.component.html',
  styleUrls: ['./list-faqs.component.css'],
})
export class ListFaqsComponent implements OnInit {
  faqs: FaqModel[] = [];

  constructor(private faqService: FaqService, private utils: UtilsService) {}

  ngOnInit(): void {
    this.faqService.findAllFaqs().subscribe((response) => {
      this.utils.checkResponse(response, 'Perguntas Frequentes');
      this.faqs = response;
    });
  }

  deleteFaq(id: number) {
    console.log(id);
    if (window.confirm("Deseja Remover Perguntas Frequentes?")){
      this.faqService.deleteFaq(id).subscribe((response) => {
        this.utils.giveFeedack('Perguntas Frequentes Removido com sucesso');
        this.ngOnInit();
      });  
    }
  }
}
