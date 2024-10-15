import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { ContactService } from './contact.service';
import { Mail } from './mail.model';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html'
})
export class ContactComponent {

  mail: Mail;
  constructor(private http: HttpClient, private contactService :ContactService, private utils: UtilsService) { 
    this.mail = {} as Mail;
  }

  sendMail() {
    this.contactService.sendMail(this.mail)
      .subscribe({
        next: data => {
          this.mail = {} as Mail;
          this.utils.giveFeedack('Mensagem enviada co sucesso. Retornaremos logo que possível.');
        },
        error: error => {
            console.error(error.message);
        }
    });
  }

  onSubmit() {
    this.sendMail();
  }

}
