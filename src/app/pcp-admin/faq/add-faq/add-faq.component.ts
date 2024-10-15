import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Stepper from 'bs-stepper';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { FaqModel } from '../faq.model';
import { FaqService } from '../faq.service';

@Component({
  selector: 'app-add-faq',
  templateUrl: './add-faq.component.html',
  styleUrls: ['./add-faq.component.css'],
})
export class AddFaqComponent implements OnInit {
  faq = {} as FaqModel;
  faqForm: FormGroup;
  stepper: Stepper;

  constructor(
    private faqService: FaqService,
    private utils: UtilsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.stepper = new Stepper(document.querySelector('#addFaqStepper'), {
      linear: false,
      animation: true,
    });

    this.faqForm = new FormGroup({
      question: new FormControl(null, Validators.required),
      answer: new FormControl(null, Validators.required),
    });
  }

  next() {
    this.faq.question = this.faqForm.get('question').value;
    this.faq.answer = this.faqForm.get('answer').value;
    this.stepper.next();
  }

  previous() {
    this.stepper.previous();
  }

  submit() {
    this.faqService.createFaq(this.faq).subscribe({
      next: (data) => {
        this.utils.giveFeedack('Pergunta adicionada com sucesso');
        this.router.navigate(['/admin/perguntas-frequentes']);
      },
      error: (error) => {
        //console.log(error.error['prettyMessage']);
        //this.utils.showError(error.error['prettyMessage']);
      },
    });
  }
}
