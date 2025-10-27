import type { User, WorkZone, UserRole, ModulosERP, ReporteTecnico, Equipo, HistorialCambio, ReporteEstado, Cliente, Cotizacion, Proyecto, ConceptoCotizacion, CotizacionEstado, Pqrs, Pago, FaqItem, FaseProyecto, MaterialProyecto, ProyectoEstado, TipoServicioProyecto, EquipoEstado, InventarioItem, MovimientoInventario, TechnicalTask, CalendarEvent, Documento, Firmante, EstadoFirma, FinancialTransaction, Backup, Contract, MaintenanceCampaign, Warranty, IntelligentModuleConfig, IntelligentSettings, Route, SignatureData, TrainingCourse, MyTask, OrdenProduccion, DynamicProcessTemplate, DynamicProcessInstance, ProcessTemplateVersion, OrdenInstalacion, OrdenMantenimiento, Actividad, RepuestoUtilizado, DocumentoAdjunto, AuditoriaMantenimiento, PlantillaMantenimiento, CampoPlantilla, EtapaProduccion, CostosProduccion, RegistroEntrega, DynamicFormField, DynamicProcessStep, DynamicProcessStage } from './types';

export type UserRole = 'super_admin' | 'admin_regional' | 'tecnico' | 'vendedor' | 'cliente' | 'no_asignado';

export interface User {
  id: string;
  nombre: string;
  correo: string;
  empresaId: string;
  rol: UserRole;
  aprobado: boolean;
  zonaTrabajoId?: string;
  clienteId?: string; // Enlace del usuario a un cliente específico
}

export interface ConfigCliente {
    idiomaPreferido: 'es' | 'en';
    modoOscuro: boolean;
    alertasPorCorreo: boolean;
}

export interface Cliente {
  id: string;
  nombre: string;
  nit: string;
  direccion: string;
  contactoPrincipal: string;
  estadoCuenta?: number;
  configCliente?: ConfigCliente;
}

export interface ModulosERP {
  ventas: boolean;
  mantenimiento: boolean;
  instalacion: boolean;
  almacen: boolean;
  soporte: boolean;
  proyectos: boolean;
  inventario: boolean;
  tareas: boolean;
  documentos: boolean;
  financial?: boolean;
  logistics?: boolean;
  produccion?: boolean;
}

// --- Módulo de Licenciamiento ---
export type LicensePlanType = 'gratuito' | 'estandar' | 'avanzado' | 'personalizado';

export interface PlanLimits {
    users: number;
    zones: number;
    documentsPerMonth: number;
    storageGB: number;
}

export interface ResourceUsage {
    users: number;
    zones: number;
    documentsThisMonth: number;
    storageUsedGB: number;
}

export interface WorkZone {
  id: string;
  nombreZona: string;
  empresaId: string;
  adminZonaId?: string;
  modulosActivos: ModulosERP;
  plan?: LicensePlanType;
  limits?: PlanLimits;
  usage?: ResourceUsage;
}

export type ReporteEstado = 'pendiente' | 'en_revision' | 'aprobado' | 'rechazado';

export interface HistorialCambio {
    fecha: string;
    usuarioId: string;
    accion: string;
    comentario?: string;
}

export type EquipoEstado = 'instalado' | 'en_mantenimiento' | 'fuera_de_servicio' | 'planificado';

export interface Equipo {
    id: string;
    nombre: string;
    clienteId: string;
    zonaTrabajoId: string;
    tipo: 'ascensor' | 'escalera_mecanica' | 'rampa' | 'montacargas';
    marca?: string;
    modelo?: string;
    numeroSerie?: string;
    ubicacion?: string;
    estado: EquipoEstado;
    fechaInstalacion?: string;
    mantenimientoActivo?: boolean;
    historialCambios?: HistorialCambio[];
    archivosAdjuntos?: { nombre: string; url: string }[];
    warrantyIds?: string[];
    qrCodeUrl?: string;
}

export interface Geolocation {
    lat: number;
    lng: number;
}

export interface SignatureData {
    signatureUrl: string;
    timestamp: string; // ISO String
    geolocation?: Geolocation;
}

export interface FacialValidationData {
    imageUrl: string;
    timestamp: string; // ISO String
    geolocation?: Geolocation;
}

export interface ReporteTecnico {
    id: string;
    equipoId: string;
    tecnicoId: string;
    zonaTrabajoId: string;
    fechaCreacion: string;
    estado: ReporteEstado;
    descripcion: string;
    observaciones: string;
    imagenes: string[];
    firmaSupervisor?: string;
    aprobadoPorId?: string;
    fechaAprobacion?: string;
    historialCambios: HistorialCambio[];
    resumenIA?: string;
    documentoUrl?: string;
    enviadoAlCliente: boolean;
    clienteId?: string; // Añadido para facilitar la búsqueda
    firmaTecnico?: SignatureData;
    tecnicoFacialValidation?: FacialValidationData;
    firmaCliente?: SignatureData;
    clienteFacialValidation?: FacialValidationData;
    estadoFirmaCliente?: 'pendiente' | 'firmado' | 'rechazado';
}

// --- Módulo de Cotizaciones ---
export type CotizacionEstado = 'borrador' | 'pendiente' | 'aprobada' | 'rechazada' | 'vencida';

export interface ConceptoCotizacion {
    id: string;
    descripcion: string;
    cantidad: number;
    valorUnitario: number;
    subtotal: number;
}

export interface Cotizacion {
    id: string;
    clienteId: string;
    vendedorId: string;
    zonaTrabajoId: string;
    fechaCreacion: string;
    fechaVencimiento: string;
    estado: CotizacionEstado;
    conceptos: ConceptoCotizacion[];
    valorTotal: number;
    moneda: 'COP' | 'USD';
    comentariosCliente?: string;
    comentariosVendedor?: string;
    documentoUrl?: string;
    aprobadaPorCliente: boolean;
    fechaAprobacion?: string;
    historialCambios: HistorialCambio[];
    asociadaAProyecto: boolean;
    proyectoId?: string;
}

export type ProyectoEstado = 'planificacion' | 'en_progreso' | 'finalizado' | 'cancelado' | 'pendiente';
export type TipoServicioProyecto = 'instalacion' | 'mantenimiento' | 'modernizacion' | 'reparacion' | 'otro';
export type FaseEstado = 'pendiente' | 'en_progreso' | 'completada' | 'retrasada';


export interface MaterialProyecto {
    id: string;
    nombre: string;
    cantidad: number;
    unidad: string;
    entregado: boolean;
}

export interface FaseProyecto {
    id: string;
    titulo: string;
    descripcion: string;
    orden: number;
    fechaInicioEstimada: string;
    fechaFinEstimada: string;
    estado: FaseEstado;
}

export interface Proyecto {
    id: string;
    nombre: string;
    cotizacionId?: string;
    clienteId: string;
    zonaTrabajoId: string;
    tipoServicio: TipoServicioProyecto;
    fechaInicioEstimada: string;
    fechaInicioReal?: string;
    fechaFinEstimada: string;
    fechaFinReal?: string;
    estado: ProyectoEstado;
    asignadoPorId: string;
    tecnicosAsignados: string[];
    materialesRequeridos: MaterialProyecto[];
    fases: FaseProyecto[];
    reportesRelacionados: string[];
    comentariosInternos?: string;
    documentacionAdjunta?: string[];
    progreso: number;
}

// --- Módulo Portal del Cliente y Soporte ---

export type PqrsEstado = 'abierto' | 'en_progreso' | 'resuelto' | 'cerrado';
export type PqrsTipo = 'peticion' | 'queja' | 'reclamo' | 'sugerencia';

export interface SentimentAnalysis {
    sentiment: 'positivo' | 'negativo' | 'neutro';
    keywords: string[];
    reasoning: string;
}

export interface Pqrs {
    id: string;
    clienteId: string;
    usuarioId: string;
    titulo: string;
    descripcion: string;
    estado: PqrsEstado;
    tipo: PqrsTipo;
    fechaCreacion: string;
    respuestaAdministrador?: string;
    fechaRespuesta?: string;
    equipoId?: string;
    zonaTrabajoId?: string;
    archivoAdjuntoUrl?: string;
    respondidaPorId?: string;
    respuestaIA?: string;
    revisadoPorHumano?: boolean;
    historialCambios: HistorialCambio[];
    sentimentAnalysis?: SentimentAnalysis;
}


export type PagoEstado = 'pendiente' | 'pagado' | 'vencido' | 'rechazado';
export type MetodoPago = 'transferencia' | 'tarjeta_credito' | 'efectivo' | 'pasarela_online';

export interface Pago {
    id: string;
    clienteId: string;
    facturaId: string;
    descripcion: string;
    valor: number;
    moneda: 'COP' | 'USD';
    fechaEmision: string;
    fechaVencimiento: string;
    fechaPago?: string;
    estado: PagoEstado;
    metodoPago?: MetodoPago;
    facturaUrl?: string;
    comprobanteUrl?: string;
    registradoPorId?: string;
    cotizacionId?: string;
}

export interface FaqItem {
    id: string;
    pregunta: string;
    respuesta: string;
    tags: string[];
}

// --- Módulo de Inventario ---
export type InventarioCategoria = 'repuesto' | 'herramienta' | 'consumible';
export type InventarioEstado = 'activo' | 'fuera_de_uso' | 'dado_de_baja';
export type MovimientoTipo = 'entrada' | 'salida' | 'ajuste';

export interface InventarioItem {
    id: string;
    codigo: string;
    nombre: string;
    descripcion: string;
    categoria: InventarioCategoria;
    stock: number;
    stockMinimo: number;
    ubicacionId: string; // Ref a WorkZone ID
    costoUnitario: number;
    estado: InventarioEstado;
    imageUrl?: string;
}

export interface MovimientoInventario {
    id: string;
    itemId: string;
    tipo: MovimientoTipo;
    cantidad: number;
    fecha: string;
    usuarioId: string;
    referencia?: string; // Ej: "Proyecto PROY-001", "Reporte REP-002", "Compra OC-123"
}

// --- Módulo de Tareas ---
export type TaskStatus = 'pendiente' | 'en_curso' | 'finalizada';

export interface TechnicalTask {
  id: string;
  title: string;
  description: string;
  assignedTo?: string; // técnico ID
  clienteId: string;
  relatedProject?: string;
  relatedEquipment?: string;
  dueDate: string; // ISO Date String
  status: TaskStatus;
  createdAt: string; // ISO Date String
  updatedAt: string; // ISO Date String
  attachments?: string[]; // URLs
  rescheduleCount?: number;
  durationMinutes?: number;
  routeId?: string;
  actualStartTime?: string;
  startLocation?: Geolocation;
  actualEndTime?: string;
  endLocation?: Geolocation;
}

// --- Módulo de Calendario ---
export type CalendarEventType = 'tarea' | 'proyecto' | 'mantenimiento' | 'pqrs';

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end?: Date;
  allDay?: boolean;
  type: CalendarEventType;
  assignedTo?: string;
  relatedProject?: string;
  relatedEquipment?: string;
  clientId?: string;
  status: 'pendiente' | 'confirmado' | 'finalizado';
  color?: string;
  resource?: any; // For react-big-calendar
  durationMinutes?: number;
}

// --- Módulo de Documentos ---
export type EstadoFirma = 'PENDIENTE' | 'FIRMADO' | 'RECHAZADO';
export type EstadoDocumento = 'PENDIENTE' | 'COMPLETADO' | 'RECHAZADO';
export type TipoDocumento = 'Contrato' | 'Informe' | 'Acta' | 'Otro';

export interface Firmante {
    usuarioId: string;
    rol: string;
    estado: EstadoFirma;
    fechaFirma?: string;
    motivoRechazo?: string;
}

export interface Documento {
    id: string;
    nombre: string;
    clienteId: string;
    tipo: TipoDocumento;
    url: string;
    fechaSubida: string;
    subidoPorId: string;
    estadoFirmas: EstadoDocumento;
    firmantes: Firmante[];
    historialAprobacion: HistorialCambio[];
    hashDocumento?: string;
}

// --- Módulo Financiero ---
export type FinancialTransactionType = 'ingreso' | 'costo';
export type FinancialCategory = 'materiales' | 'mano_de_obra' | 'transporte' | 'viaticos' | 'facturacion_proyecto' | 'facturacion_servicio' | 'otros';

export interface FinancialTransaction {
    id: string;
    type: FinancialTransactionType;
    category: FinancialCategory;
    description: string;
    amount: number;
    date: string; // ISO Date String
    relatedProjectId?: string;
    relatedTaskId?: string;
    relatedClientId?: string;
    tecnicoId?: string;
    zonaTrabajoId: string;
}

// --- Módulo de Backups ---
export type BackupStatus = 'completado' | 'en_progreso' | 'fallido';
export type BackupModule = 'usuarios' | 'zonas' | 'reportes' | 'proyectos' | 'cotizaciones' | 'documentos' | 'inventario' | 'todo';

export interface Backup {
    id: string;
    fecha: string; // ISO Date String
    usuarioId: string; // User who initiated
    empresaId: string;
    status: BackupStatus;
    modulos: BackupModule[];
    tamanoGB: number;
    hash?: string;
    archivoUrl?: string; // URL to download
}

// --- Módulo de Contratos ---
export type ContractType = 'mantenimiento_preventivo' | 'mantenimiento_correctivo' | 'instalacion' | 'licencia_software' | 'garantia';
export type ContractStatus = 'borrador' | 'activo' | 'vencido' | 'cancelado' | 'pendiente_firma';

export interface Contract {
    id: string;
    nombre: string;
    clienteId: string;
    tipo: ContractType;
    fechaInicio: string; // ISO Date String
    fechaFin: string; // ISO Date String
    estado: ContractStatus;
    autoRenovacion: boolean;
    valorMensual?: number;
    moneda: 'COP' | 'USD';
    documentoId: string; // ID del documento firmado en el módulo de documentos
    equipoIds?: string[]; // Equipos cubiertos por el contrato
    proyectoId?: string; // Proyecto relacionado
    historial: HistorialCambio[];
}

// --- Módulo de Mantenimiento Predictivo ---
export type MaintenanceCampaignStatus = 'sugerida' | 'planificada' | 'en_ejecucion' | 'completada' | 'cancelada';
export type MaintenanceCampaignType = 'preventivo' | 'correctivo' | 'actualizacion' | 'inspeccion';

export interface MaintenanceCampaign {
    id: string;
    nombre: string;
    tipo: MaintenanceCampaignType;
    status: MaintenanceCampaignStatus;
    fechaCreacion: string; // ISO Date String
    creadaPor: 'ia' | 'usuario';
    usuarioId?: string; // si fue creada por usuario
    descripcion: string; // Razón de la campaña
    equipoIds: string[]; // IDs de los equipos afectados
    zonaTrabajoId?: string; // Opcional si es multi-zona
}

// --- Módulo de Garantías ---
export type WarrantyType = 'fabricante' | 'instalacion' | 'modernizacion' | 'reparacion' | 'servicio';
export type WarrantyStatus = 'vigente' | 'por_vencer' | 'vencida' | 'cancelada';

export interface Warranty {
    id: string;
    nombre: string;
    clienteId: string;
    equipoId: string;
    tipo: WarrantyType;
    fechaInicio: string; // ISO Date String
    fechaFin: string; // ISO Date String
    estado: WarrantyStatus;
    cobertura: string;
    documentoId?: string; // ID del documento de garantía
}

// --- Módulo de Configuración Inteligente ---
export type IntelligentMode = 'manual' | 'assisted' | 'automated';

export type IntelligentModuleName = 
    | 'reports'
    | 'quotes'
    | 'calendar'
    | 'warranties'
    | 'pqrs'
    | 'documents'
    | 'inventory'
    | 'payments'
    | 'financial'
    | 'logistics';

export interface IntelligentModuleConfig {
    id: IntelligentModuleName;
    label: string;
    description: string;
}

export type IntelligentSettings = Record<IntelligentModuleName, IntelligentMode>;

// --- Módulo de Rutas y Movilidad ---
export type RouteStatus = 'planificada' | 'en_curso' | 'completada' | 'cancelada';

export interface RouteStop {
    taskId: string;
    order: number;
    status: 'pendiente' | 'completada' | 'cancelada';
    estimatedArrival?: string; // ISO Date String
    actualArrival?: string; // ISO Date String
}

export interface Route {
    id: string;
    technicianId: string;
    date: string; // ISO Date String
    status: RouteStatus;
    stops: RouteStop[];
    totalDurationMinutes: number;
    totalDistanceKm: number;
}

// --- Módulo de Capacitación ---
export type LessonType = 'lectura' | 'video' | 'presentacion';

export interface Question {
    id: string;
    text: string;
    options: string[];
    correctAnswer: string;
}

export interface Quiz {
    questions: Question[];
    passingScore: number; // Porcentaje (e.g., 80)
}

export interface Lesson {
    id: string;
    title: string;
    type: LessonType;
    durationMinutes: number;
    contentUrl?: string; // Para videos o presentaciones
}

export interface CourseModule {
    id: string;
    title: string;
    lessons: Lesson[];
}

export interface TrainingCourse {
    id: string;
    title: string;
    description: string;
    targetRole: UserRole[];
    modules: CourseModule[];
    quiz: Quiz;
}

export interface UserProgress {
    userId: string;
    courseId: string;
    completedLessons: string[]; // Array de lesson IDs
    quizAttempts: {
        score: number;
        date: string;
    }[];
    certificationId?: string;
}

export type TaskPriority = 'Alta' | 'Media' | 'Baja';

export interface MyTask {
  id: string;
  title: string;
  priority: TaskPriority;
  dueDate: string;
}

// --- Módulo de Producción ---
export type EstadoProduccion = 'planificada' | 'en_produccion' | 'control_calidad' | 'lista_para_entrega' | 'entregada' | 'retrasada' | 'cancelada';
export type EstadoProduccionEtapa = 'pendiente' | 'en_progreso' | 'completada' | 'retrasada';
export type TipoEntrega = 'parcial' | 'total';

export interface CostosProduccion {
    directos: {
      manoObra: number;
      maquinaria: number;
      insumos: number;
      repuestos: number;
    };
    indirectos: {
      administrativos: number;
      otros: number;
    };
    total: number;
}

export interface EtapaProduccion {
    id: string;
    titulo: string;
    descripcion: string;
    orden: number;
    tipo: 'diseno' | 'ensamblaje' | 'pruebas' | 'calidad' | 'entrega';
    fechaInicioEstimada: string;
    fechaFinEstimada: string;
    fechaInicioReal?: string;
    fechaFinReal?: string;
    estado: EstadoProduccionEtapa;
    responsableId?: string;
}

export interface RegistroEntrega {
    id: string;
    fecha: string;
    tipo: TipoEntrega;
    cantidad: number;
    recibidoPor: string; // Nombre de quien recibe
    documentoUrl?: string; // URL al acta de entrega
}

export interface OrdenProduccion {
    id: string;
    nombreProducto: string;
    proyectoId?: string;
    clienteId?: string;
    responsableId: string; // ID del usuario supervisor
    cantidad: number;
    estado: EstadoProduccion;
    progreso: number;
    fechaInicioEstimada: string;
    fechaEntregaEstimada: string;
    fechaInicioReal?: string;
    fechaEntregaFinal?: string;
    etapas: EtapaProduccion[];
    costos: CostosProduccion;
    entregas: RegistroEntrega[];
    notas?: string;
}

// --- Módulo de Mantenimiento ---
export type TipoMantenimiento = 'preventivo' | 'correctivo';
export type EstadoMantenimiento = 'pendiente' | 'en_proceso' | 'finalizado' | 'cerrado';
export type PrioridadMantenimiento = 'alta' | 'media' | 'baja';
export type TipoDocumentoAdjunto = 'checklist' | 'foto' | 'manual' | 'otros';

export interface Actividad {
  id: string;
  nombre: string;
  descripcion: string;
  realizada: boolean;
  fecha?: string;
  observaciones?: string;
}

export interface RepuestoUtilizado {
  id: string;
  inventarioItemId: string; // Link to INVENTARIO collection
  nombre: string;
  referencia: string;
  cantidad: number;
  costoUnitario: number;
}

export interface DocumentoAdjunto {
  id: string;
  nombre: string;
  url: string;
  tipo: TipoDocumentoAdjunto;
}

export interface AuditoriaMantenimiento {
  id: string;
  ordenMantenimientoId: string;
  empresaId: string;
  evaluadorId: string;
  checklist: {
      pregunta: string;
      respuesta: boolean;
  }[];
  observaciones: string;
  fecha: string; // ISO String
  resultado: 'aprobado' | 'rechazado' | 'observado';
}

export interface OrdenMantenimiento {
  id: string;
  empresaId: string;
  equipoId: string;
  tipo: TipoMantenimiento;
  estado: EstadoMantenimiento;
  prioridad: PrioridadMantenimiento;
  descripcionProblema: string;
  tecnicoAsignadoId: string;
  coordinadorId: string;
  fechaProgramada: string;
  fechaInicio?: string;
  fechaCierre?: string;
  actividades: Actividad[];
  repuestosUtilizados: RepuestoUtilizado[];
  documentosAdjuntos: DocumentoAdjunto[];
  observaciones?: string;
  firmadoPorCliente?: boolean;
  firmaClienteURL?: string;
}

// Plantillas de Mantenimiento
export interface CampoPlantilla {
    tipo: 'checkbox' | 'foto' | 'firma' | 'texto';
    etiqueta: string;
    obligatorio: boolean;
}

export interface PlantillaMantenimiento {
    id: string;
    nombre: string;
    empresaId: string;
    tipo: 'correctivo' | 'preventivo';
    campos: CampoPlantilla[];
    creadoPor: string;
    creadoEn: string; // ISO String
}


// --- Módulo de Procesos Dinámicos ---
export type DynamicFormFieldType = 'text' | 'textarea' | 'number' | 'select' | 'checkbox' | 'date' | 'signature' | 'image' | 'gps' | 'facial_validation';

export interface DynamicFormField {
  id: string;
  label: string;
  type: DynamicFormFieldType;
  required: boolean;
  options?: string[]; // Para campos tipo 'select'
  placeholder?: string;
}

export interface DynamicProcessCondition {
  fieldId: string;
  expectedValue: any;
  targetStage: number; // The index of the target stage
  targetStep: number;  // The index of the target step in the target stage
}

export interface DynamicProcessStep {
  id: string;
  title: string;
  description: string;
  fields: DynamicFormField[];
  responsibleRole: UserRole; // Rol responsable de completar este paso
  conditions?: DynamicProcessCondition[];
}

export interface DynamicProcessStage {
  id: string;
  title: string;
  order: number;
  steps: DynamicProcessStep[];
}

export interface ProcessTemplateVersion {
  version: number;
  createdAt?: string; // ISO Date
  createdBy?: string; // User ID
  stages: DynamicProcessStage[];
}

export interface DynamicProcessTemplate {
  id: string;
  name: string;
  description: string;
  appliesTo: ('production' | 'instalacion' | 'mantenimiento' | 'soporte')[];
  versiones: Record<string, ProcessTemplateVersion>;
}


export type DynamicProcessStatus = 'pendiente' | 'en_progreso' | 'en_revision' | 'rechazado' | 'completado';

export interface DynamicProcessHistoryEntry {
    userId: string;
    rol?: UserRole;
    timestamp: string;
    stage: number;
    step: number;
    data?: Record<string, any>;
    details?: string;
    action?: string;
}

export interface DynamicProcessInstance {
  id: string;
  templateId: string;
  templateVersion: string;
  estado: DynamicProcessStatus;
  origen?: 'produccion' | 'instalacion' | 'mantenimiento';
  origenId: string;
  iniciadoPor: string;
  fechaInicio: string;
  fechaActualizacion: string;
  fechaCompletado?: string;
  currentStage: number;
  currentStep: number;
  formData: Record<string, any>;
  history: DynamicProcessHistoryEntry[];
}


// --- Módulo de Instalación ---
export type EstadoInstalacion = 'pendiente' | 'en_ejecucion' | 'auditoria' | 'completada' | 'cancelada';
export type EstadoEtapaInstalacion = 'pendiente' | 'en_progreso' | 'completada' | 'retrasada';

export interface EtapaInstalacion {
    id: string;
    nombre: string;
    descripcion: string;
    responsableId: string;
    fechaInicio: string; // ISO String
    fechaFin: string; // ISO String
    estado: EstadoEtapaInstalacion;
    evidencias: string[]; // Array of URLs
}

export interface AuditoriaInstalacion {
    auditorId: string;
    fecha: string; // ISO String
    aprobada: boolean;
    comentarios: string;
}

export interface OrdenInstalacion {
    id: string;
    nombre: string;
    empresaId: string;
    clienteId: string;
    proyectoId?: string;
    ordenProduccionId?: string;
    equipoId: string;
    responsableId: string;
    estado: EstadoInstalacion;
    etapas: EtapaInstalacion[];
    progreso: number;
    auditoriaInstalacion?: AuditoriaInstalacion;
    documentacion: string[]; // Array of doc URLs
    observaciones?: string;
    notasInternas?: string;
}

export type { User, WorkZone, UserRole, ModulosERP, ReporteTecnico, Equipo, HistorialCambio, ReporteEstado, Cliente, Cotizacion, Proyecto, ConceptoCotizacion, CotizacionEstado, Pqrs, Pago, FaqItem, FaseProyecto, MaterialProyecto, ProyectoEstado, TipoServicioProyecto, EquipoEstado, InventarioItem, MovimientoInventario, TechnicalTask, CalendarEvent, Documento, Firmante, EstadoFirma, FinancialTransaction, Backup, Contract, MaintenanceCampaign, Warranty, IntelligentModuleConfig, IntelligentSettings, Route, SignatureData, TrainingCourse, MyTask, OrdenProduccion, DynamicProcessTemplate, DynamicProcessInstance, ProcessTemplateVersion, OrdenMantenimiento, Actividad, RepuestoUtilizado, DocumentoAdjunto, AuditoriaMantenimiento, PlantillaMantenimiento, CampoPlantilla, DynamicFormField, DynamicProcessStep, DynamicProcessStage };
