import { CitizenCategoryModel,RateCodeEnum, CitizenRateModel } from '../../citizen-rates/citizen-rate.model';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';
import { CitizenPaymentModel, CitizenPaymentRequestModel } from '../citizen-payment.model';
import { CitizenPaymentService } from '../citizen-payment.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';
import { RegistrationLicensePlateModel, ServiceRateEnum } from '../../citizen-registration/citizen-registration.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { PaymentService } from 'src/app/admin/payment/payment.service';
import { CategoryModel, RateModel, ServiceRateModel } from 'src/app/admin/rates/rate.model';
import { PaymentModel, PaymentRequestModel } from 'src/app/admin/payment/payment.model';
import { RegistrationLicensePlateService } from 'src/app/admin/registration/scenario1/model-and-service/registrationLicensePlate.services';
import { RegistrationOwnerService } from 'src/app/admin/registration/scenario2/registration-owner-model-service/registration-owner.service';
import { CarModel } from 'src/app/admin/registration/scenario2/registration-owner-model-service/commin.model';
import { RegistrationEmissionModel, Scenario9Model } from 'src/app/admin/registration/scenario6/model-and-service-registration-emission/registrationEmission.model';
import { CitizenScenario4Model } from '../../citizen-registration/citizen-scenario4/citizen-model-and-service-scenario4/citizen-scenario4.model';
import { CitizenScenario3Model } from '../../citizen-registration/citizen-scenario3/citizen-model-and-service-scenario3/citizen-scenario3.model';
import { Scenario3Service } from 'src/app/admin/registration/scenario3/model-and-service-scenario3/scenario3.services';
import { Scenario5Service } from 'src/app/admin/registration/scenario5/model-and-service-scenario5/scenario5.services';
import { RegistrationEmissionService } from 'src/app/admin/registration/scenario6/model-and-service-registration-emission/registrationEmission.service';
import { Scenario7Service } from 'src/app/admin/registration/scenario7/model-and-service-scenario7/scenario7.service';
import { Scenario8Service } from 'src/app/admin/registration/scenario8/model-and-service-scenario8/scenario8.service';
import { Scenario9Service } from 'src/app/admin/registration/scenario9/model-and-service-scenario9/scenario9.service';
import { Scenario4Service } from '../../citizen-registration/citizen-scenario4/citizen-model-and-service-scenario4/citizen-scenario4.services';
import { CitizenScenario5Model } from '../../citizen-registration/citizen-scenario5/citizen-model-and-service-scenario5/citizen-scenario5.model';
import { StringUtils } from 'turbocommons-ts/utils/StringUtils';

@Component({
  selector: 'app-citizen-payment',
  templateUrl: './citizen-payment.component.html',
  styleUrls: ['./citizen-payment.component.css']
})
export class CitizenPaymentComponent implements OnInit {

  @Input() sonServicesRate: CitizenServiceRateModel;
  @Input() sonLicensePlate: RegistrationLicensePlateModel;
  @Output() paymentResult = new EventEmitter<CitizenPaymentModel>();
  @Output() showRegistrationMatricula = new EventEmitter<boolean>();


  CategoryModel: CategoryModel
  rates: RateModel [] = []

  public form: FormGroup;

  public payments: PaymentModel[];
  public payment = {} as PaymentRequestModel;
  public paymentResponse = {} as PaymentModel;

  formRequest: boolean = true;
  formInvoice: boolean = false;
  formPayment: boolean = false;
  formSuccess: boolean = false;
  formSuccessUrl: boolean = false;
  formErro: boolean = false;
  inputMpesa: boolean = false;
  inputMkesh: boolean = false;
  inputEmola: boolean = false;
  inputCard: boolean = false;
  btnGenerateReference: boolean = false;
  btnPay: boolean = true;
  btnInvoice: boolean = true;
  btnDownload: boolean = false;
  btnDownl: boolean = false;
  btnReceipt: boolean = false;
  btnClose: boolean = false;
  reprintStatus: boolean = false
  showInputCard: boolean = false;
  showPaying: boolean = false;
  showReference: boolean = false;


  fileToUpload: File | null = null;
  fieldMessage: String = 'Escolher ficheiro';

  transactionReference: string;
  holderNuit: string;
  holderName: string;
  processNumber: string;
  amount: number;
  currency: string;
  revenueTypeCode: string;
  revenueTypeDescription: string;
  paymentDescription: string;
  requestId: number;
  licenseNumber: string;
  total: number = 0;
  auth: any;
  phoneNumber: number
  email: string
  businessData: any;
  licensePlate: RegistrationLicensePlateModel;
  driver: RegistrationEmissionModel;
  scenario4: CitizenScenario4Model;
  car: CarModel;
  scenario3: CitizenScenario3Model;
  scenario5: CitizenScenario5Model;
  scenario7: RegistrationEmissionModel;
  scenario8: any;
  scenario9: Scenario9Model
  // scenario9: CitizenScenario9Model

  constructor(
    private paymentService: PaymentService,
    private authservice: AuthService,
    private licensePlateService: RegistrationLicensePlateService,
    private registrationOwnerService: RegistrationOwnerService,
    private registrationEmissionService: RegistrationEmissionService,
    private scenario4Service: Scenario4Service,
    private scenario3Service: Scenario3Service,
    private scenario5Service: Scenario5Service,
    private scenario7Service: Scenario7Service,
    private scenario8Service: Scenario8Service,
    private scenario9Service: Scenario9Service,

    private utils: UtilsService,
  ) { }

  ngOnInit(): void {

    this.scenario3 = this.scenario3Service.getScenario3()
    this.scenario4 = this.scenario4Service.getScenario4()
    this.scenario5 = this.scenario5Service.getScenario5()
    this.scenario7 = this.scenario7Service.getScenario7()
    this.scenario7Service.getScenario7()?this.scenario8 = this.scenario7Service.getScenario7():null
    this.registrationOwnerService.getRegistrationOwner()?this.scenario8 = this.registrationOwnerService.getRegistrationOwner():null

    this.driver = this.registrationEmissionService.getDriverData()
    this.licensePlate = this.licensePlateService.getRegistrationPlate()
    this.car = this.registrationOwnerService.getRegistrationOwner()
    this.scenario9 = this.scenario9Service.getScenario9()

    if(this.sonServicesRate && (this.sonServicesRate?.scenario == ServiceRateEnum.BOOKLET_SCENARIO ||
      this.sonServicesRate?.scenario == ServiceRateEnum.EMISSION_SCENARIO ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_4 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_3 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_5 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_7 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_8 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_9
    )){
      this.filterRate(this.sonServicesRate, null)
    }

    if(this.sonServicesRate && this.sonLicensePlate?.categoryCode){
      this.filterRate(this.sonServicesRate, this.sonLicensePlate?.categoryCode)
    }

    this.form = new FormGroup({
      'customerMSISDN': new FormControl(null, [Validators.required, Validators.minLength(9)]),
      'email': new FormControl(null,   [Validators.required, Validators.email,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')])
    });

  }

  filterRate(serviceRate: ServiceRateModel, categoryCode: string){
    if((serviceRate.scenario==ServiceRateEnum.BOOKLET_SCENARIO && serviceRate.code!=="0013") ||
      serviceRate.scenario==ServiceRateEnum.EMISSION_SCENARIO ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_7 ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_8 ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_9
    ){
      this.rates = serviceRate?.categories[0]?.rates
      this.totalRate(this.rates)
      return
    }

    if(serviceRate.scenario==ServiceRateEnum.SCENARIO_3){
      serviceRate.categories.forEach(element => {
        element.code==this.scenario3.vehicleType?this.rates=element.rates:null;
      })
      this.totalRate(this.rates)
      return
    }

    if(serviceRate.scenario==ServiceRateEnum.SCENARIO_4){
      let rate = serviceRate?.categories[0]?.rates.filter(r=>r.amount==Number(this.scenario4?.displacementType) && r.code!=RateCodeEnum.DISPLACEMENT)[0]
      let rateTax = serviceRate?.categories[0]?.rates.filter(r=>r.code==RateCodeEnum.DISPLACEMENT)[0]
      rateTax.amount = 0
      this.total  = rate?.amount *  this.scenario4?.days * this.scenario4?.technicianNumber
      rateTax.amount = this.total
      this.rates.push(rateTax)
      return
    }


    if(serviceRate.scenario==ServiceRateEnum.SCENARIO_5){
      this.rates = serviceRate?.categories[0]?.rates

      if(this.scenario5?.alvaraIssuanceRate==null || this.scenario5?.alvaraIssuanceRate!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010001")
      }
      if(this.scenario5?.installationInspectionRate==null || this.scenario5?.installationInspectionRate!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010002")
      }
      if(this.scenario5?.equippingRate==null || this.scenario5?.equippingRate!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010003")
      }
      this.totalRate(this.rates)
      return
    }



   if(serviceRate.scenario==ServiceRateEnum.LICENSEPLATE_SCENARIO ||
      (serviceRate.scenario==ServiceRateEnum.BOOKLET_SCENARIO && serviceRate.code==="0013")
    ){

      serviceRate.categories.forEach(element => {
        element.code==categoryCode?this.rates=element.rates:null;
      })

      if(serviceRate.code!=="0013"){
        if(this.sonLicensePlate?.modelApproval==null || this.sonLicensePlate?.modelApproval!=true){
          this.rates = this.rates.filter(r=>r.description!="Aprovação de modelo")
        }
        if(this.sonLicensePlate?.markApproval==null || this.sonLicensePlate?.markApproval!=true){
          this.rates = this.rates.filter(r=>r.description!="Aprovação de marca")
        }
      }

      this.totalRate(this.rates)
      return
    }

  }

  totalRate(rates: RateModel[]){
    rates.forEach(e => {
      if(e?.amount){
        this.total =  this.total + e.amount
      }
    });
  }

  setPaymentDetails(){
    this.auth = this.authservice.getPrincipal()

    if(this.sonServicesRate.scenario==ServiceRateEnum.BOOKLET_SCENARIO){
      this
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.EMISSION_SCENARIO){
      this.businessData = this.driver
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_3){
      this.businessData = this.scenario3
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_4){
      this.businessData = this.scenario4
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_5){
      this.businessData = this.scenario5
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_7){
      this.businessData = this.scenario7
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_8){
      this.businessData = this.scenario8
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_9){
      this.businessData = this.scenario9
    }else{
      this.businessData = this.licensePlateService.getRegistrationPlate()
    }

    const delegationCode = localStorage.getItem('selectedDelegationCode');


    this.payment.rates = this.rates
    this.payment.businessData = JSON.stringify(this.businessData)
    this.payment.unitCode = delegationCode || this.auth?.organicCode;  // Usa o delegationCode ou o código orgânico como backup
    this.payment.payerIdentificationType = "NUIT"
    this.payment.payerIdentificationNumber = this.businessData?.nuit+""
    this.payment.paymentMethod = "CARD"
    this.inputEmola?this.payment.paymentMethod = "EMOLA":null;
    this.inputMpesa?this.payment.paymentMethod = "MPESA":null;
    this.email?this.payment.paymentMethod = "card":null
    this.phoneNumber?this.payment.customerMSISDN = "258"+this.phoneNumber:null
    this.email?this.payment.email = this.email:null
  }

  public paymentByMpesa() {
    this.showPaying = true

    this.setPaymentDetails()

    let rates = this.payment.rates.map(r => ({ ...r, creationDate: null, activatedBy: null, updateDate: null, activationDate: null }));
    this.payment.rates = rates

    this.paymentService.paymentByMpesa(this.payment).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse?.status == "PROCESSED"){
          this.utils.giveFeedack("Pagamento efectuado com sucesso")
          console.log(response)
          this.formRequest = true;
          this.formInvoice = true;
          this.formPayment = false;
          this.formSuccess = true;
          this.formErro = false;
          this.btnGenerateReference = true
          this.btnInvoice = true
          this.btnPay = false
          this.btnDownload = false;
          this.btnReceipt = true;
          this.btnClose = true;
          this.showInputCard = false
        }

        this.showPaying = false

        console.log("gravado com sucesso")
      },
      (error) => {
        console.log("entrou no sitio errado xs");
        this.utils.showError("Transacção não ocorreu com sucesso")
        this.formSuccess = false;
        this.formErro = false;
        this.btnClose = true;
        this.showPaying = false
        // this.spinner.hide();
      }
    );

  }

  public paymentByCard(){

    this.showPaying = true
    this.setPaymentDetails()

    let rates = this.payment.rates.map(r => ({ ...r, creationDate: null, activatedBy: null, updateDate: null, activationDate: null }));
    this.payment.rates = rates

    this.paymentService.paymentByCard(this.payment).subscribe(
      (response) => {
        this.paymentResponse = response;
        console.log(this.paymentResponse);

        if (StringUtils.isUrl(response?.url)) {
          window.open(response.url, '_blank');
          console.log(response)
          this.formRequest = true;
          this.formInvoice = true;
          this.formPayment = false;
          this.formErro = false;
          this.btnPay = false
          this.btnDownload = false;
          this.btnClose = true;
          this.formSuccessUrl = true
        }

        this.showPaying = false

      },
      (error) => {
        this.utils.showError("Transacção não ocorreu com sucesso")
        this.formSuccess = false;
        this.formSuccessUrl = false;
        this.formErro = false;
        this.btnClose = true;
        this.showPaying = false
      }
    );

  }

  public checkPaymentStatus(referenceIdentifier: string){
    this.paymentService.checkPaymentStatus(referenceIdentifier).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse?.status == "PROCESSED"){
          this.utils.giveFeedack("Pagamento efectuado com sucesso")
          console.log(response)
          this.formRequest = true;
          this.formInvoice = true;
          this.formPayment = false;
          this.formSuccess = true;
          this.formSuccessUrl = false;
          this.formErro = false;
          this.btnGenerateReference = true
          this.btnInvoice = true
          this.btnPay = false
          this.btnDownload = false;
          this.btnReceipt = true;
          this.btnClose = true;
          this.showInputCard = false
        }

        this.showPaying = false

        console.log("gravado com sucesso")
      },
      (error) => {
        console.log("entrou no sitio errado xs");
        this.utils.showError("Transacção não ocorreu com sucesso")
        this.formSuccess = false;
        this.formErro = false;
        this.btnClose = true;
        this.showPaying = false
      }
    );
  }

  public showFormPayment() {
    this.formRequest = true;
    this.formInvoice = true;
    this.formPayment = true;
    this.btnInvoice = true;
    this.btnPay = true;
  }

  public showFormPaymentInvoice() {
    this.formRequest = false;
    this.formInvoice = true;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
    this.btnDownload = true;
  }

  public showFormInvoice() {
    this.formRequest = false;
    this.formInvoice = true;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
    this.btnDownload = false;
  }


  public showFormRequest() {
    this.formRequest = true;
    this.formInvoice = false;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
  }

  public showInputMpesa() {
    this.inputMpesa = true;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = false;
    this.email = null
  }

  public showInputMkesh() {
    this.inputMpesa = false;
    this.inputMkesh = true;
    this.inputEmola = false;
    this.inputCard = false;
  }

  public showInputEmola() {
    this.inputMpesa = false;
    this.inputMkesh = false;
    this.inputEmola = true;
    this.inputCard = false;
  }

  public showInputCardMethod() {
    this.inputMpesa = false;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = true;
    this.phoneNumber = null
  }

  reportInv(){

    let applicant, nuit, chassi
    if(this.licensePlate?.name){
      applicant = this.licensePlate?.name
      nuit = this.licensePlate?.nuit
      chassi = this.licensePlate?.chassi
    }
    if(this.driver?.name){
      applicant = this.driver?.name
    }
    if(this.scenario3?.owner){
      applicant = this.scenario3?.owner
      chassi = this.scenario3?.chassisNumber
    }
    if(this.scenario4?.name ){
      applicant = this.scenario4?.name
    }
    // if(this.scenario5?.name){
    //   applicant = this.scenario5?.name
    //   nuit = this.scenario5?.nuit
    // }
    if(this.scenario7?.name){
      applicant = this.scenario7?.name
    }

    let licensePlateReport = {
      "username":"",
      "numberPlate":this.car?.numberPlate,
      "currency":"MZN",
      "entityCode":"12315",
      "organicDescription":this.paymentResponse.unitDescription,
      "applicant":applicant,
      "nuit": nuit,
      "chassi": chassi,
      "paymentPlatform":  this.payment.paymentMethod,
      "transactionReference":this.paymentResponse.transactionReference,
      "serviceDescription":this.sonServicesRate.description,
      "paymentDate":this.paymentResponse.paymentDate,
      "total":this.paymentResponse.amount,
      "amount":this.paymentResponse.amount,
      "rates": this.rates
    }

    this.paymentService.reportInvoice(licensePlateReport).subscribe(
      file => {
        const report: Blob = new Blob([file], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(report);

        // Create a link element
        const a = document.createElement('a');
        a.href = url;
        a.download = 'avisodePagamento.pdf'; // Set the desired file name
        document.body.appendChild(a); // Append the link to the body
        a.click(); // Trigger the download
        document.body.removeChild(a); // Remove the link after triggering the download
        window.URL.revokeObjectURL(url); // Clean up the URL object
      }
    );
  }

  reportRecipt() {

    let applicant, nuit, chassi
    if(this.licensePlate?.name){
      applicant = this.licensePlate?.name
      nuit = this.licensePlate?.nuit
      chassi = this.licensePlate?.chassi
    }
    if(this.driver?.name){
      applicant = this.driver?.name
    }
    if(this.scenario3?.owner){
      applicant = this.scenario3?.owner
      chassi = this.scenario3?.chassisNumber
    }
    if(this.scenario4?.name ){
      applicant = this.scenario4?.name
    }
    if(this.scenario5?.name){
      applicant = this.scenario5?.name
      nuit = this.scenario5?.nuit
    }
    if(this.scenario7?.name){
      applicant = this.scenario7?.name
    }
    if(this.scenario9?.name){
      applicant = this.scenario9?.name
    }


    let licensePlateReport = {
      "username":"",
      "numberPlate":this.car?.numberPlate,
      "currency":"MZN",
      "entityCode":"12315",
      "organicDescription":this.paymentResponse.unitDescription,
      "applicant": applicant,
      "nuit": nuit,
      "chassi": chassi,
      "paymentPlatform":  this.payment.paymentMethod,
      "transactionReference":this.paymentResponse.transactionReference,
      "serviceDescription":this.sonServicesRate.description,
      "paymentDate":this.paymentResponse.paymentDate,
      "total":this.paymentResponse.amount,
      "amount":this.paymentResponse.amount,
      "rates": this.rates
    }

    this.paymentService.reportRecipt(licensePlateReport).subscribe(
      file => {
        const report: Blob = new Blob([file], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(report);

        // Create a link element
        const a = document.createElement('a');
        a.href = url;
        a.download = 'recibo.pdf'; // Set the desired file name
        document.body.appendChild(a); // Append the link to the body
        a.click(); // Trigger the download
        document.body.removeChild(a); // Remove the link after triggering the download
        window.URL.revokeObjectURL(url); // Clean up the URL object
      }
    );

  }

  generateReference(){
    this.showPaying = true

    this.setPaymentDetails()

    let rates = this.payment.rates.map(r => ({ ...r, creationDate: null, activatedBy: null, updateDate: null, activationDate: null }));
    this.payment.rates = rates

    this.paymentService.requestReference(this.payment).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse != null){
          this.showReference = true
        }

        this.showPaying = false
        console.log("gravado com sucesso")
      },
      (error) => {
        console.log("entrou no sitio errado xs");
        this.utils.showError("Transacção não ocorreu com sucesso")
        this.formSuccess = false;
        this.formErro = false;
        this.btnClose = true;
        this.showPaying = false
        this.showReference = false
      }
    );

  }

  previuos() {
    this.showRegistrationMatricula.emit(true);
  }
}
