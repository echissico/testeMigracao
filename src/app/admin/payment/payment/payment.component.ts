import { CategoryModel, RateCodeEnum, RateModel } from './../../rates/rate.model';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';
import { PaymentModel, PaymentRequestModel } from '../payment.model';
import { PaymentService } from '../payment.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ServiceRateModel } from '../../rates/rate.model';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { Scenario4Model } from '../../registration/scenario4/model-and-service-scenario4/scenario4.model';
import { Scenario4Service } from '../../registration/scenario4/model-and-service-scenario4/scenario4.services';
import { Scenario3Service } from '../../registration/scenario3/model-and-service-scenario3/scenario3.services';
import { Scenario3Model } from '../../registration/scenario3/model-and-service-scenario3/scenario3.model';
import { Scenario5Service } from '../../registration/scenario5/model-and-service-scenario5/scenario5.services';
import { Scenario5Model } from '../../registration/scenario5/model-and-service-scenario5/scenario5.model';
import { RegistrationLicensePlateService } from '../../registration/scenario1/model-and-service/registrationLicensePlate.services';
import { CarModel } from '../../registration/scenario2/registration-owner-model-service/commin.model';
import { RegistrationOwnerService } from '../../registration/scenario2/registration-owner-model-service/registration-owner.service';
import { RegistrationEmissionService } from '../../registration/scenario6/model-and-service-registration-emission/registrationEmission.service';
import { Scenario7Service } from '../../registration/scenario7/model-and-service-scenario7/scenario7.service';
import { Scenario9Service } from '../../registration/scenario9/model-and-service-scenario9/scenario9.service';
import { Scenario10Service } from '../../registration/scenario10/model-and-service-scenario10/scenario10.service';
import { Scenario12Service } from '../../registration/scenario12/model-and-service/scenario12.service';
import { Scenario11Service } from '../../registration/scenario11/model-and-service-scenario11/scenario11.service';
import { Scenario15Service } from '../../registration/scenario15/model-and-service-scenario15/scenario15.service';
import { RegistrationEmissionModel, RegistrationLicensePlateModel, Scenario12Model,
  Scenario14Model, Scenario15Model, Scenario9Model } from '../../registration/service-mode-registration/registration.model';
import { PaymentMethodEnum, ProfileEnum, ServiceCodeEnum, ServiceRateEnum } from '../../registration/service-mode-registration/registration.enum';
import { Scenario14Service } from '../../registration/scenario14/model-and-service-scenario14/scenario14.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  @Input() sonServicesRate: ServiceRateModel;
  @Input() sonLicensePlate: RegistrationLicensePlateModel;
  @Output() paymentResult = new EventEmitter<PaymentModel>();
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
  formPendingMkesh: boolean = false;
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
  phoneNumber: number
  businessData: any;
  licensePlate: RegistrationLicensePlateModel;
  driver: RegistrationEmissionModel;
  scenario4: Scenario4Model;
  car: CarModel;
  scenario3: Scenario3Model;
  scenario5: Scenario5Model;
  scenario7: RegistrationEmissionModel;
  scenario8: any;
  scenario9: Scenario9Model
  scenario10: RegistrationLicensePlateModel
  scenario11: RegistrationLicensePlateModel
  scenario12: Scenario12Model;
  scenario14: Scenario14Model;
  scenario15: Scenario15Model;

  constructor(
    private paymentService: PaymentService,
    private authservice: AuthService,
    private utils: UtilsService,
    private licensePlateService: RegistrationLicensePlateService,
    private registrationOwnerService: RegistrationOwnerService,
    private registrationEmissionService: RegistrationEmissionService,
    private scenario4Service: Scenario4Service,
    private scenario3Service: Scenario3Service,
    private scenario5Service: Scenario5Service,
    private scenario7Service: Scenario7Service,
    private scenario9Service: Scenario9Service,
    private scenario10Service: Scenario10Service,
    private scenario11Service: Scenario11Service,
    private scenario12Service: Scenario12Service,
    private scenario14Service: Scenario14Service,
    private scenario15Service: Scenario15Service,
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
    this.scenario10 = this.scenario10Service.getScenario10()
    this.scenario11 = this.scenario11Service.getScenario11()
    this.scenario12 = this.scenario12Service.getScenario12()
    this.scenario14 = this.scenario14Service.getScenario14()
    this.scenario15 = this.scenario15Service.getScenario15()

    if(this.sonServicesRate &&
      (this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_2 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_6 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_4 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_3 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_5 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_7 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_8 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_9 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_10 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_11 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_12 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_14 ||
      this.sonServicesRate?.scenario == ServiceRateEnum.SCENARIO_15
    )){
      this.filterRate(this.sonServicesRate, null)
    }else if(this.sonServicesRate && this.sonLicensePlate?.categoryCode){
      this.filterRate(this.sonServicesRate, this.sonLicensePlate?.categoryCode)
    }

    this.form = new FormGroup({
      'customerMSISDN': new FormControl(null, [Validators.required, Validators.minLength(9)]),
      'email': new FormControl(null,   [Validators.required, Validators.email,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')])
    });

  }

  filterRate(serviceRate: ServiceRateModel, categoryCode: string){

    if((serviceRate.scenario==ServiceRateEnum.SCENARIO_2 && serviceRate.code!=="0013") ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_6 ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_7 ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_8 ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_9 ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_14 ||
      serviceRate.scenario==ServiceRateEnum.SCENARIO_15
    ){

      if(serviceRate.code==ServiceCodeEnum.TAXA_FIXACAO_LOTACAO){

        if(this.car?.CapacityFixingRate!=null && this.car?.CapacityFixingRate!=false){
          let rate = {} as RateModel
          rate.amount = this.car?.CapacityFixingRateAmount
          rate.description = this.car?.CapacityFixingRateDescription
          rate.code = this.sonServicesRate?.categories[0]?.rates[0]?.code
          this.rates.push(rate)
        }

        this.rates.push({...serviceRate?.categories[0]?.rates[0]})
        this.totalRate(this.rates)
        return
      }

      if(Object.values(ServiceCodeEnum).includes(serviceRate.code as ServiceCodeEnum)){
        this.rates = serviceRate?.categories.filter(r=>r.code==this.car?.categoryCode || r.code==this.driver?.categoryCode
          || r.code==this.scenario15?.categoryCode || r.code==this.scenario14?.categoryCode
        )[0].rates
        this.totalRate(this.rates)
        return
      }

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

    if(serviceRate.scenario==ServiceRateEnum.SCENARIO_10){

      if(serviceRate.code!='0018' && serviceRate.code!='0022'&& serviceRate.code!='0028'){
        let rate = { ...serviceRate?.categories[0]?.rates[0] };
        this.rates=[]
        this.rates.push(rate)
        this.totalRate(this.rates)
        return
      }

      if(serviceRate.code=="0022"){
        let rate = { ...serviceRate?.categories[0]?.rates[0] };
        rate.amount = this.scenario10.salaryQuantity * this.scenario10.wageMinimum
        this.rates=[]
        this.rates.push(rate)
        this.totalRate(this.rates)
        return
      }

      if(serviceRate.code=="0028"){
        let rate = { ...serviceRate?.categories[0]?.rates[0] };
        rate.amount = this.scenario10.amount
        this.rates=[]
        this.rates.push(rate)

        this.totalRate(this.rates)
        return
      }


      serviceRate.categories.forEach(element => {
        element.code==this.scenario10.categoryCode?this.rates=element.rates:null;
      })

      if(this.scenario10.categoryCode=="00180006" || this.scenario10.categoryCode=="00180005"){
        for (let i = 0; i < this.rates.length; i++) {
          this.rates[i].amount = this.scenario10.amount
        }
      }

      console.log(this.rates);

      this.totalRate(this.rates)
      return

    }//end scenario 10


    if(serviceRate.scenario==ServiceRateEnum.SCENARIO_11){
      console.log(serviceRate);
      let r = { ...serviceRate?.categories[0]?.rates[0] };
      r.amount = this.scenario11.amount * r.amount
      this.rates=[]
      this.rates.push(r)
      this.totalRate(this.rates)
      return
    }

    if(serviceRate.scenario==ServiceRateEnum.SCENARIO_12){
      this.rates = []
      let c = serviceRate?.categories.filter(c=>c.code=="00200006")
      this.rates.push(c[0].rates[0])

      if(this.scenario12.bookletIssuanceRate==true){
        let c2 = serviceRate?.categories.filter(c=>c.code=="00200007")
        this.rates.push(c2[0].rates[0])
      }

      if(this.scenario12.vehicleCategoryRate==true){
        let c3 = serviceRate?.categories.filter(c=>c.code==this.scenario12.categoryCode)
        this.rates.push(c3[0].rates[0])
        console.log(c3[0].rates[0]);
      }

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
      if(this.scenario5?.transferPropertyByLicenseEndorsement==null || this.scenario5?.transferPropertyByLicenseEndorsement!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010004")
      }
      if(this.scenario5?.changeDesignationbyLicenseEndorsement==null || this.scenario5?.changeDesignationbyLicenseEndorsement!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010005")
      }
      if(this.scenario5?.changeHeadquartersLicenseEndorsement==null || this.scenario5?.changeHeadquartersLicenseEndorsement!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010006")
      }
      if(this.scenario5?.changeVehicleClassLicenseEndorsement==null || this.scenario5?.changeVehicleClassLicenseEndorsement!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010007")
      }
      if(this.scenario5?.proofCertificateLicenseIssuance==null || this.scenario5?.proofCertificateLicenseIssuance!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010008")
      }
      if(this.scenario5?.itinerantDrivingLessonsAuthorizationRate==null || this.scenario5?.itinerantDrivingLessonsAuthorizationRate!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010009")
      }
      if(this.scenario5?.permanentActivityClosedAuthorizationRate==null || this.scenario5?.permanentActivityClosedAuthorizationRate!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010010")
      }
      if(this.scenario5?.temporaryClosedAuthorizationRate==null || this.scenario5?.temporaryClosedAuthorizationRate!=true){
        this.rates = this.rates.filter(r=>r.code!="000900010011")
      }
      this.totalRate(this.rates)
      return
    }

    if(serviceRate.scenario==ServiceRateEnum.SCENARIO_1 ||
      (serviceRate.scenario==ServiceRateEnum.SCENARIO_2 && serviceRate.code=="0013")
    ){

      if(serviceRate.code=="0013"){
        serviceRate.categories.forEach(element => {
          element.code==this.car?.categoryCode?this.rates=element.rates:null;
        })
      }else{
        serviceRate.categories.forEach(element => {
          element.code==categoryCode?this.rates=element.rates:null;
        })
      }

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

  setPaymentDetails(){

    if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_2){
      this.businessData = this.car
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_6){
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
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_10){
      this.businessData = this.scenario10
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_11){
        this.businessData = this.scenario11
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_12){
      this.businessData = this.scenario12
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_14){
      this.businessData = this.scenario14
    }else if(this.sonServicesRate.scenario==ServiceRateEnum.SCENARIO_15){
      this.businessData = this.scenario15
    }else{
      this.businessData = this.licensePlateService.getRegistrationPlate()
    }

    this.payment.id = null
    this.payment.rates = this.rates
    this.payment.businessData = JSON.stringify(this.businessData)
    this.authservice.getPrincipal()?.accessProfileCode.toUpperCase()==ProfileEnum.CIDADAO?
    this.payment.unitCode = localStorage.getItem('selectedDelegationCode'):
    this.payment.unitCode = this.authservice.getPrincipal()?.organicCode;

    this.payment.paymentMethod = PaymentMethodEnum.CARTAO
    this.inputEmola?this.payment.paymentMethod = PaymentMethodEnum.EMOLA:null;
    this.inputMpesa?this.payment.paymentMethod = PaymentMethodEnum.MPESA:null;
    this.inputMkesh?this.payment.paymentMethod = PaymentMethodEnum.MKESH:null;
    this.payment.payerIdentificationType = "NUIT"
    this.payment.payerIdentificationNumber = this.businessData?.nuit+""
    this.inputMpesa?this.payment.customerMSISDN = "258"+this.form.get('customerMSISDN').value:this.payment.customerMSISDN = this.form.get('customerMSISDN').value+"";
  }

  paymentByMpesa() {

    if(this.form.get('customerMSISDN').value.toString().length<9){
      this.utils.warning("Digite um número válido")
      return
    }
    if(this.inputEmola && this.form.get('customerMSISDN').value.toString().substring(0,2)!="87" && this.form.get('customerMSISDN').value.toString().substring(0,2)!="86"){
      this.utils.warning("O método de pagamento 'E-Mola' só aceita os números telefónicos com os seguintes prefixos: 87 e 86")
      return
    }
    if(this.inputMpesa && this.form.get('customerMSISDN').value.toString().substring(0,2)!="84" && this.form.get('customerMSISDN').value.toString().substring(0,2)!="85"){
      this.utils.warning("O método de pagamento 'M-Pesa' só aceita os números telefónicos com os seguintes prefixos: 85 e 84")
      return
    }

    if(this.inputMkesh && this.form.get('customerMSISDN').value.toString().substring(0,2)!="82" && this.form.get('customerMSISDN').value.toString().substring(0,2)!="83"){
      this.utils.warning("O método de pagamento 'mKesh' só aceita os números telefónicos com os seguintes prefixos: 82 e 83")
      return
    }

    this.setPaymentDetails()

    let rates = this.payment.rates.map(r => ({ ...r, creationDate: null, activatedBy: null, updateDate: null, activationDate: null }));
    this.payment.rates = rates

    this.showPaying = true

    this.pay()

  }

  paymentByCard(){
  }

  checkPaymentStatus(){
    this.paymentService.checkPaymentStatus(this.paymentResponse?.referenceIdentifier).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse?.status == "PROCESSED"){
          this.utils.giveFeedack("Pagamento efectuado com sucesso!")
          this.showFinishedPayment()
        }

        if( this.paymentResponse?.status == "PENDING"){
          this.utils.warning("Transacção não ocorreu com sucesso!")
          this.formRequest = false;
          this.formInvoice = false;
          this.formPayment = false;
          this.formSuccess = false;
          this.formErro = false;
          this.btnGenerateReference = false
          this.btnInvoice = false
          this.btnPay = false
          this.btnDownload = false;
          this.btnReceipt = false;
          this.btnClose = false;
          this.showInputCard = false
          this.formPendingMkesh = true
        }

        this.showPaying = false
      },
      (error) => {
        this.utils.showError("Transacção não ocorreu com sucesso.")
        this.utils.showError(error?.error?.rawMessage+"")
        this.formSuccess = false;
        this.formErro = false;
        this.btnClose = true;
        this.showPaying = false
        this.paymentResponse = {}  as PaymentModel
      }
    );
  }

  showFormPayment() {
    this.formRequest = true;
    this.formInvoice = true;
    this.formPayment = true;
    this.btnInvoice = true;
    this.btnPay = true;
  }

  showFormPaymentInvoice() {
    this.formRequest = false;
    this.formInvoice = true;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
    this.btnDownload = true;
  }

  showFormInvoice() {
    this.formRequest = false;
    this.formInvoice = true;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
    this.btnDownload = false;
  }

  showFormRequest() {
    this.formRequest = true;
    this.formInvoice = false;
    this.formPayment = false;
    this.btnInvoice = false;
    this.btnPay = false;
    this.formErro = false;
    this.formSuccess = false;
  }

  showInputMpesa() {
    this.inputMpesa = true;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = false;
  }

  showInputMkesh() {
    this.inputMpesa = false;
    this.inputMkesh = true;
    this.inputEmola = false;
    this.inputCard = false;
  }

  showInputEmola() {
    // this.utils.warning("Serviço Indisponível!")
    // return
    this.inputMpesa = false;
    this.inputMkesh = false;
    this.inputEmola = true;
    this.inputCard = false;
  }

  showInputCardMethod() {
    this.utils.warning("Servico Indisponível, Selecione outro método de pagamento.")
    return
    this.inputMpesa = false;
    this.inputMkesh = false;
    this.inputEmola = false;
    this.inputCard = true;
  }

  showFinishedPayment(){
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
    this.formPendingMkesh = false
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
    if(this.scenario10?.name){
      applicant = this.scenario10?.name
      nuit = this.scenario10?.nuit
    }
    if(this.scenario11?.name){
      applicant = this.scenario11?.name
      nuit = this.scenario10?.nuit
    }
    if(this.scenario12?.chassisNumber){
      chassi = this.scenario12?.chassisNumber
    }
    if(this.scenario14?.name){
      applicant = this.scenario14?.name
    }
    if(this.scenario15?.name){
      applicant = this.scenario15?.name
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
        const report: Blob = new Blob([file], { type: 'application/pdf'});
        const url = window.URL.createObjectURL(report);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'avisodePagamento.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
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
    if(this.scenario10?.name){
      applicant = this.scenario10?.name
      nuit = this.scenario10?.nuit
    }
    if(this.scenario11?.name){
      applicant = this.scenario11?.name
      nuit = this.scenario11?.nuit
    }
    if(this.scenario12?.chassisNumber){
      applicant = this.scenario12?.owner
      chassi = this.scenario12?.chassisNumber
    }
    if(this.scenario14?.name){
      applicant = this.scenario14?.name
    }
    if(this.scenario15?.name){
      applicant = this.scenario15?.name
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
        const a = document.createElement('a');
        a.href = url;
        a.download = 'recibo.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    );

  }

  previuos() {
    this.showRegistrationMatricula.emit(true);
  }

  pay(){
    this.paymentService.paymentByMpesa(this.payment).subscribe(
      (response) => {
        this.paymentResponse = response;
        if( this.paymentResponse?.status == "PROCESSED"){
          this.utils.giveFeedack("Pagamento efectuado com sucesso!")
          this.showFinishedPayment()
        }

        if( this.paymentResponse?.status == "PENDING" && this.inputMkesh == true){
          this.utils.warning("Transacção não ocorreu com sucesso!")
          this.formRequest = false;
          this.formInvoice = false;
          this.formPayment = false;
          this.formSuccess = false;
          this.formErro = false;
          this.btnGenerateReference = false
          this.btnInvoice = false
          this.btnPay = false
          this.btnDownload = false;
          this.btnReceipt = false;
          this.btnClose = false;
          this.showInputCard = false
          this.formPendingMkesh = true
        }

        this.showPaying = false
      },
      (error) => {
        this.utils.showError("Transacção não ocorreu com sucesso.")
        this.utils.showError(error?.error?.rawMessage+"")
        this.formSuccess = false;
        this.formErro = false;
        this.btnClose = true;
        this.showPaying = false
        this.paymentResponse = {}  as PaymentModel
      }
    );
  }

}
