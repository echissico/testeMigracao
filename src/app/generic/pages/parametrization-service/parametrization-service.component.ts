import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

interface Beneficiary {
  nome: string;
  exemplo: string;
}

@Component({
  selector: 'app-parametrization-service',
  templateUrl: './parametrization-service.component.html',
  styleUrls: ['./parametrization-service.component.css'],
})
export class ParametrizationServiceComponent implements OnInit {
  parametrizeForm: FormGroup;
  tiposServico = ['Taxa', 'Multa', 'Produto', 'Bens', 'Outro'];
  beneficiaries: Beneficiary[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.parametrizeForm = this.fb.group({
      nomeServico: [{ value: '', disabled: true }, Validators.required],
      tipoServico: ['', Validators.required],
      prazoPagamento: ['', [Validators.required, Validators.min(1)]],
      preDefinido: [false],
      valorUnitario: ['', Validators.required],
      nomeBeneficiario: [''],
      exemploBeneficiario: [''],
      dataInicio: ['', Validators.required],
      dataFim: [''],
    });
  }

  ngOnInit() {
    const nomeServico = this.route.snapshot.paramMap.get('nomeServico');
    this.parametrizeForm.patchValue({ nomeServico });
  }

  addBeneficiary() {
    if (this.beneficiaries.length < 3) {
      const nome = this.parametrizeForm.value.nomeBeneficiario.trim();
      const exemplo = this.parametrizeForm.value.exemploBeneficiario.trim();

      if (nome && exemplo) {
        this.beneficiaries.push({ nome, exemplo });
        this.parametrizeForm.patchValue({
          nomeBeneficiario: '',
          exemploBeneficiario: '',
        });
      }
    }
  }

  removeBeneficiary(index: number) {
    this.beneficiaries.splice(index, 1);
  }

  onBack() {
    this.router.navigate(['/services']);
  }

  onNext() {
    console.log(this.parametrizeForm.value);
    alert('Configuração salva com sucesso!');
  }

  onCancel() {
    this.router.navigate(['/services']);
  }
}
