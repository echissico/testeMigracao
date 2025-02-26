import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface Servico {
  id: number;
  descricao: string;
  valorUnitario: number;
}

interface Association {
  servico: string;
  provincia: string;
  distrito: string;
  filial: string;
  valorEspecifico: number;
  fr: string;
  cer: string;
}

@Component({
  selector: 'app-associate-service',
  templateUrl: './associate-service.component.html',
  styleUrls: ['./associate-service.component.css'],
})
export class AssociateServiceComponent implements OnInit {
  associateForm: FormGroup;
  servicos: Servico[] = [
    { id: 1, descricao: 'Mensalidade', valorUnitario: 500 },
    { id: 2, descricao: 'Taxa de Exame', valorUnitario: 300 },
    { id: 3, descricao: 'Material Escolar', valorUnitario: 200 },
  ];
  provincias = [
    'Maputo',
    'Gaza',
    'Inhambane',
    'Sofala',
    'Manica',
    'Tete',
    'Zambézia',
    'Nampula',
    'Niassa',
    'Cabo Delgado',
  ];
  distritos = {
    Maputo: ['Matola', 'Boane'],
    Gaza: ['Xai-Xai', 'Chókwè'],
    Inhambane: ['Maxixe', 'Vilankulo'],
  };
  distritosFiltrados: string[] = [];
  filiais = [
    'Escola Primária 25 de Junho',
    'Escola Secundária Josina Machel',
    'Instituto Industrial da Matola',
  ];
  frs = ['FR1', 'FR2', 'FR3'];
  cers = ['CER1', 'CER2', 'CER3'];
  associations: Association[] = [];

  constructor(private fb: FormBuilder, private router: Router) {
    this.associateForm = this.fb.group({
      servico: ['', Validators.required],
      provincia: ['', Validators.required],
      distrito: ['', Validators.required],
      filial: ['', Validators.required],
      valorGeral: [{ value: '', disabled: true }],
      valorEspecifico: ['', Validators.required],
      fr: ['', Validators.required],
      cer: ['', Validators.required],
    });
  }

  ngOnInit() {}

  updateDistritos() {
    const provinciaSelecionada = this.associateForm.value.provincia;
    this.distritosFiltrados = this.distritos[provinciaSelecionada] || [];
    this.associateForm.patchValue({ distrito: '' });
  }

  updateValorGeral() {
    const selectedService = this.servicos.find(
      (s) => s.id == this.associateForm.value.servico
    );
    this.associateForm.patchValue({
      valorGeral: selectedService ? selectedService.valorUnitario : '',
    });
  }

  addItem() {
    const formValue = this.associateForm.value;
    const selectedService = this.servicos.find(
      (s) => s.id == formValue.servico
    );
    if (selectedService) {
      this.associations.push({
        servico: selectedService.descricao,
        provincia: formValue.provincia,
        distrito: formValue.distrito,
        filial: formValue.filial,
        valorEspecifico: formValue.valorEspecifico,
        fr: formValue.fr,
        cer: formValue.cer,
      });

      this.associateForm.patchValue({
        valorEspecifico: '',
        fr: '',
        cer: '',
      });
    }
  }

  removeItem(index: number) {
    this.associations.splice(index, 1);
  }

  onBack() {
    this.router.navigate(['/sespe']);
  }

  onNext() {
    alert('Associação realizada com sucesso!');
  }

  onCancel() {
    this.router.navigate(['/sespe']);
  }
}
