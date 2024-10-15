import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Stepper from 'bs-stepper';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { FaqModel } from '../faq.model';
import { FaqService } from '../faq.service';

@Component({
  selector: 'app-edit-faq',
  templateUrl: './edit-faq.component.html',
  styleUrls: ['./edit-faq.component.css'],
})
export class EditFaqComponent implements OnInit {
  faq = {} as FaqModel;
  faqForm: FormGroup;
  stepper: Stepper;

  constructor(
    private faqService: FaqService,
    private utils: UtilsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.faqForm = new FormGroup({
      question: new FormControl(null, Validators.required),
      answer: new FormControl(null, Validators.required),
    });

    const id = this.route.snapshot.params['id'];

    this.faqService.findFaq(id).subscribe({
      next: (data) => {
        this.faq = data;
        this.faqForm.patchValue(data);
      },
      error: (error) => {},
    });
    this.stepper = new Stepper(document.querySelector('#addFaqStepper'), {
      linear: false,
      animation: true,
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
    this.faqService.updateFaq(this.faq).subscribe({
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
