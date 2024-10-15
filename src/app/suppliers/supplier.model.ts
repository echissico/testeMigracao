import { BaseModel, Pageable, BaseFilter } from '../base.model';

export interface SupplierModel extends BaseModel {
  name: string;
  businessName: string;
  nuit: string;
  address: string;
  province: string;
  phoneNumber: string;
  email: string;
  prevented: boolean;
  preventionStartDate: Date;
  preventionEndDate: Date;
  preventionReason: string;
  enrolments: SupplierEnrolmentModel[];
}

export interface SupplierEnrolmentModel extends BaseModel {
  supplierNuit: string;
  supplier: SupplierModel;
  personType: string;
  certificateNumber: string;
  year: string;
  requestStatus: string;
  requestStatusDate: Date;
  requestSource: string;
  documentationStatus: string;
  documentationStatusDate: Date;
  details: EnrolmentDetailModel[];
}

export interface EnrolmentDetailModel extends BaseModel {
  supplierNuit: string;
  industry: IndustryModel;
  enrolmentStatus: string;
  enrolmentStatusDate: Date;
  eligibilityStatus: string;
  eligibilityStatusDate: Date;
}

export interface CAESectionModel extends BaseModel {
  code: string;
  description: string;
  divisions: CAEDivisionModel[];
}

export interface CAEDivisionModel extends BaseModel {
  code: string;
  description: string;
  section: CAESectionModel;
  industries: IndustryModel[];
}

export interface IndustryModel extends BaseModel {
  code: string;
  name: string;
  categoryType: string;
  division: CAEDivisionModel;
}

export interface RequiredDocumentTypeModel extends BaseModel {
  personType: string;
  documentType: string;
  qualificationType: string;
}

export interface SupplierDocumentModel extends BaseModel {
  supplierNuit: string;
  documentType: string;
  documentNumber: string;
  issueDate: Date;
  expirationDate: Date;
  enabled: boolean;
  delivered: boolean;
  uploaded: boolean;
  fileName: string;
  content: string;
}

export enum SupplierStatus {
  REGULAR = 'Regular',
  IRREGULAR = 'Irregular',
  DELIVERED = 'Entregue',
  INCOMPLETE = 'Incompleta',
  NOT_DELIVERED = 'Não Entregue',
  ENROLLED = 'Inscrito',
  NOT_ENROLLED = 'Não Inscrito',
  SINGLE_PERSON = 'Consultor em Nome Individual',
  COLLECTIVE_PERSON = 'Empresa Colectiva',
  COLLECTIVE_PERSON_WITH_SINGLE_NUIT = 'Empresa em nome Individual (EI)',
  FINISHED = 'Finalizada',
  IN_PROGRESS = 'Em Andamento',
  CANCELED = 'Cancelada',
  GOODS_PROVIDERS = 'Fornecedores de Bens',
  SERVICE_PROVIDERS = 'Prestadores de Serviços',
  CONTRACT_OF_PUBLIC_WORKS = 'Contrato de Obras Públicas',
  RELATION_BETWEEN_STATE_ORGANS_AND_FOREIGN_SUPPLIES = 'RELATION_BETWEEN_STATE_ORGANS_AND_FOREIGN_SUPPLIES',
  SUBMITTED = 'Submetida',
  AWAITING_VALIDATION = 'Aguardando validação',
  VALIDATED_AND_AWAITING_CONFORMANCE = 'Validado e aguardando conformidade',
  FINALIZED = 'Finalizado',
  APPROVED = 'Aprovado',
  DECLINED = 'Recusada',
  ECONOMIC_AGENT = 'Agente Económico',
  REPRESENTATIVE = 'Representante',
  ADMIN = 'Administrador',
  USER = 'Utilizador Interno',
  SIC = 'Inicial',
  SAC = 'Actualização',
  ADMINISTATIVO_MIGRACAO_MEX_CEF = 'Administrativo Migração MEX/CEF',
  ALVARA_CONSTRUCAO_CIVIL = 'Alvará de Construção Civil',
  BI = 'BI',
  CARTA_ABONATORIA = 'Carta Abonatória',
  FOREIGN_SUPPLIER_DOCUMENTS = 'Documentos Fornecedor Estrangeiro',
  CERTIDAO_EXECUCAO_JUDICIAL = 'Certidão de Execução Judicial',
  CERTIDAO_QUITACAO_FISCAL = 'Certidão de Quitação Fiscal',
  CERTIDAO_QUITACAO_JUNTO_INSS = 'Certidão de Quitação junto ao INSS',
  CERTIDAO_REGISTO_COMERCIAL = 'Certidão de Registo Comercial',
  CERTIDAO_REGISTO_INSCRICAO_ACTIVIDADE_PROFISSIONAL_ALVARA = 'Certidão de Registo / Inscrição em Actividade Profissional ou Alvará',
  CERTIFICADO_HABILITACOES_LITERARIAS_PROFISSIONAIS = 'Certificado de Habilitações Literárias ou Profissionais',
  DECLARACAO_CONCORRENTE = 'Declaração de Concorrente',
  DECLARACAO_EQUIPA_PROFISSIONAL_TECNICA = 'Declaração de Equipa Profissional e Técnica',
  DECLARACAO_INSTALACOES_EQUIPAMENTOS = 'Declaração de Instalações e Equipamentos',
  DIRE = 'DIRE',
  ESCRITURA_PUBLICA_ESTATUTO_ACTUALIZADO = 'Escritura Púiblico ou Estatuto Actualizado',
  LICENCA_CONSTRUCAO_CIVIL = 'Licença de Construção Civil',
  MODELO_10 = 'Modelos de ISPC, IRPS, 10, 20, 22 e outros',
  PASSAPORTE = 'Passaporte',
}

export interface SupplierPage extends Pageable {
  content: SupplierModel[];
}

export interface SupplierViolationPage extends Pageable {
  content: SupplierViolationModel[];
}

export interface SupplierFilter extends BaseFilter {
  nuit: string;
  name: string;
}

export interface EnrolmentRequestDocumentModel extends BaseModel {
  supplierNuit: String;
  enrollmentRequestId: number;
  documentType: String;
  documentName: string;
  uploaded: boolean;
  fileName: string;
  content: string;
}

export interface EnrolmentRequestModel extends BaseModel {
  supplierNuit: string;
  personType: string;
  requestType: string;
  requestStatus: string;
  requestStatusDate: Date;
  statusRemarks: string;
  // selectedIndustries: number[];
  documents: EnrolmentRequestDocumentModel[];
}

export interface EnrolmentRequestIndustryModel extends BaseModel {
  supplierNuit: string;
  industry: IndustryModel;
}

export interface SupplierViolationModel extends BaseModel {
  name: string;
  businessName: string;
  nuit: string;
  infraction: string;
  sanctionType: string;
  sanction: string;
  email: string;
  cleared: boolean;
  startDate: Date;
  endDate: Date;
  sanctionLiftingDate: Date;
}
