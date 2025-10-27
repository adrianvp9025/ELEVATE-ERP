import type { User, WorkZone, UserRole, ModulosERP, ReporteTecnico, Equipo, HistorialCambio, ReporteEstado, Cliente, Cotizacion, Proyecto, ConceptoCotizacion, CotizacionEstado, Pqrs, Pago, FaqItem, FaseProyecto, MaterialProyecto, ProyectoEstado, TipoServicioProyecto, EquipoEstado, InventarioItem, MovimientoInventario, TechnicalTask, CalendarEvent, Documento, Firmante, EstadoFirma, FinancialTransaction, Backup, Contract, MaintenanceCampaign, Warranty, IntelligentModuleConfig, IntelligentSettings, Route, SignatureData, TrainingCourse, MyTask, OrdenProduccion, DynamicProcessTemplate, DynamicProcessInstance, ProcessTemplateVersion, OrdenInstalacion, OrdenMantenimiento, Actividad, RepuestoUtilizado, DocumentoAdjunto, AuditoriaMantenimiento, PlantillaMantenimiento, CampoPlantilla, EtapaProduccion, CostosProduccion, RegistroEntrega, DynamicFormField, DynamicProcessStep, DynamicProcessStage } from './types';

const placeholderSignatureUrl = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMDAgMTUwIj48ZyBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggZD0iTTIwIDgwIFEgNzAgMjAgMTMwIDgwIFQgMjgwIDIwIiBmaWxsPSJub25lIi8+PC9nPjwvc3ZnPg==';

const placeholderSignatureData = (timestamp: string, lat?: number, lng?: number): SignatureData => ({
    signatureUrl: placeholderSignatureUrl,
    timestamp: timestamp,
    ...(lat && lng && { geolocation: { lat, lng }})
});

const TEMPLATE_PROC_QC_01_V1: ProcessTemplateVersion = {
  version: 1,
  stages: [
    {
      id: 'stage-qc-1',
      title: 'Verificación de Componentes',
      order: 0,
      steps: [
        {
          id: 'step-qc-1-1',
          title: 'Inspección Visual',
          description: 'Revisar acabados, soldaduras y dimensiones generales.',
          responsibleRole: 'tecnico',
          fields: [
            { id: 'qc-f-1', label: '¿Presenta defectos visuales?', type: 'checkbox', required: true },
            { id: 'qc-f-2', label: 'Observaciones de la inspección', type: 'textarea', required: false },
            { id: 'qc-f-3', label: 'Evidencia fotográfica', type: 'image', required: true },
          ],
          conditions: [
            { fieldId: 'qc-f-1', expectedValue: true, targetStage: 3, targetStep: 0 }
          ]
        }
      ]
    },
    {
      id: 'stage-qc-2',
      title: 'Pruebas Funcionales',
      order: 1,
      steps: [
        {
          id: 'step-qc-2-1',
          title: 'Prueba de Encendido',
          description: 'Verificar que el componente enciende y responde a los comandos básicos.',
          responsibleRole: 'tecnico',
          fields: [
            { id: 'qc-f-4', label: '¿El equipo enciende correctamente?', type: 'checkbox', required: true },
            { id: 'qc-f-5', label: 'Voltaje de entrada (V)', type: 'number', required: true },
          ]
        }
      ]
    },
    {
      id: 'stage-qc-3',
      title: 'Aprobación Final',
      order: 2,
      steps: [
        {
          id: 'step-qc-3-1',
          title: 'Firma del Supervisor de Calidad',
          description: 'La firma confirma que el producto cumple todos los estándares de calidad.',
          responsibleRole: 'admin_regional',
          fields: [
            { id: 'qc-f-6', label: 'Firma de Aprobación', type: 'signature', required: true },
          ]
        }
      ]
    },
     {
      id: 'stage-qc-4',
      title: 'Proceso Rechazado',
      order: 3,
      steps: [
        {
          id: 'step-qc-4-1',
          title: 'Rechazo Registrado',
          description: 'El componente fue rechazado por defectos visuales. El proceso termina aquí. Se debe notificar al área de producción.',
          responsibleRole: 'admin_regional',
          fields: []
        }
      ]
    }
  ]
};

const TEMPLATE_PROC_INSTALL_AUDIT_01_V1: ProcessTemplateVersion = {
  version: 1,
  stages: [
    {
      id: 'stage-install-audit-1',
      title: 'Revisión Documental',
      order: 0,
      steps: [
        {
          id: 'step-install-audit-1-1',
          title: 'Verificación de Actas',
          description: 'Asegurar que el acta de entrega y otros documentos estén firmados por el cliente.',
          responsibleRole: 'admin_regional',
          fields: [
            { id: 'ia-f-1', label: '¿Acta de entrega firmada?', type: 'checkbox', required: true },
            { id: 'ia-f-2', label: 'Adjuntar copia del acta firmada', type: 'image', required: true },
          ]
        }
      ]
    },
    {
      id: 'stage-install-audit-2',
      title: 'Validación Técnica',
      order: 1,
      steps: [
        {
          id: 'step-install-audit-2-1',
          title: 'Checklist de Seguridad Post-Instalación',
          description: 'Un técnico debe realizar una última revisión de seguridad en el sitio.',
          responsibleRole: 'tecnico',
          fields: [
            { id: 'ia-f-3', label: '¿Sistemas de frenos probados?', type: 'checkbox', required: true },
            { id: 'ia-f-4', label: '¿Comunicación de emergencia funcional?', type: 'checkbox', required: true },
            { id: 'ia-f-5', label: 'Validación facial del técnico en sitio', type: 'facial_validation', required: true },
          ]
        }
      ]
    },
    {
      id: 'stage-install-audit-3',
      title: 'Cierre de Auditoría',
      order: 2,
      steps: [
        {
          id: 'step-install-audit-3-1',
          title: 'Firma del Auditor',
          description: 'El auditor confirma que el proceso de instalación ha sido completado y verificado.',
          responsibleRole: 'admin_regional',
          fields: [
            { id: 'ia-f-6', label: 'Comentarios finales de la auditoría', type: 'textarea' },
            { id: 'ia-f-7', label: 'Firma del auditor', type: 'signature', required: true },
          ]
        }
      ]
    }
  ]
};

const TEMPLATE_PROC_MAINT_AUDIT_01_V1: ProcessTemplateVersion = {
  version: 1,
  stages: [
    {
      id: 'stage-maint-audit-1',
      title: 'Verificación del Trabajo',
      order: 0,
      steps: [
        {
          id: 'step-maint-audit-1-1',
          title: 'Revisión de Actividades',
          description: 'Confirmar que todas las actividades del checklist se completaron.',
          responsibleRole: 'admin_regional',
          fields: [
            { id: 'ma-f-1', label: '¿Checklist de actividades completado?', type: 'checkbox', required: true },
            { id: 'ma-f-2', label: '¿Repuestos utilizados registrados correctamente?', type: 'checkbox', required: true },
          ]
        }
      ]
    },
    {
      id: 'stage-maint-audit-2',
      title: 'Feedback del Cliente',
      order: 1,
      steps: [
        {
          id: 'step-maint-audit-2-1',
          title: 'Confirmación de Satisfacción',
          description: 'Verificar si el cliente está satisfecho con el servicio realizado.',
          responsibleRole: 'admin_regional',
          fields: [
            { id: 'ma-f-3', label: '¿Se contactó al cliente post-servicio?', type: 'checkbox', required: true },
            { id: 'ma-f-4', label: 'Comentarios del cliente', type: 'textarea' },
          ]
        }
      ]
    },
    {
      id: 'stage-maint-audit-3',
      title: 'Cierre de Auditoría',
      order: 2,
      steps: [
        {
          id: 'step-maint-audit-3-1',
          title: 'Firma del Auditor',
          description: 'El auditor aprueba el cierre de la orden de mantenimiento.',
          responsibleRole: 'admin_regional',
          fields: [
            { id: 'ma-f-5', label: 'Firma de cierre de auditoría', type: 'signature', required: true },
          ]
        }
      ]
    }
  ]
};


const EMPRESA_1_DATA = {
    CLIENTES: [
        { id: 'cliente-1', nombre: 'Constructora Capital', nit: '900.123.456-7', direccion: 'Carrera 7 # 71-21', contactoPrincipal: 'Elena Gómez', estadoCuenta: -1250000, configCliente: { idiomaPreferido: 'es', modoOscuro: false, alertasPorCorreo: true } },
        { id: 'cliente-2', nombre: 'Centro Comercial Andino', nit: '800.987.654-3', direccion: 'Carrera 11 # 82-71', contactoPrincipal: 'Juan Pérez', estadoCuenta: 0, configCliente: { idiomaPreferido: 'es', modoOscuro: true, alertasPorCorreo: false } }
    ] as Cliente[],

    ZONAS_DE_TRABAJO: [
      {
        id: 'zona-norte',
        nombreZona: 'Almacén Principal (Norte)',
        empresaId: 'empresa-1',
        adminZonaId: 'user-2',
        modulosActivos: {
          ventas: true,
          mantenimiento: true,
          instalacion: true,
          almacen: true,
          soporte: true,
          proyectos: true,
          inventario: true,
          tareas: true,
          documentos: true,
          financial: true,
          logistics: true,
          produccion: true,
        },
        plan: 'avanzado',
        limits: { users: 50, zones: 5, documentsPerMonth: 1000, storageGB: 50 },
        usage: { users: 10, zones: 2, documentsThisMonth: 120, storageUsedGB: 5.2 },
      },
      {
        id: 'zona-sur',
        nombreZona: 'Almacén Secundario (Sur)',
        empresaId: 'empresa-1',
        adminZonaId: 'user-6',
        modulosActivos: {
          ventas: false,
          mantenimiento: true,
          instalacion: false,
          almacen: true,
          soporte: true,
          proyectos: false,
          inventario: true,
          tareas: true,
          documentos: false,
          financial: false,
          logistics: false,
          produccion: false,
        },
        plan: 'estandar',
        limits: { users: 10, zones: 1, documentsPerMonth: 100, storageGB: 5 },
        usage: { users: 3, zones: 1, documentsThisMonth: 23, storageUsedGB: 1.1 },
      },
    ] as WorkZone[],

    USUARIOS: [
      {
        id: 'user-1',
        nombre: 'Ana García (Súper Admin)',
        correo: 'ana.garcia@example.com',
        empresaId: 'empresa-1',
        rol: 'super_admin',
        aprobado: true,
      },
      {
        id: 'user-2',
        nombre: 'Carlos Rodriguez (Admin Regional)',
        correo: 'carlos.rodriguez@example.com',
        empresaId: 'empresa-1',
        rol: 'admin_regional',
        aprobado: true,
        zonaTrabajoId: 'zona-norte',
      },
      {
        id: 'user-3',
        nombre: 'Lucía Fernandez (Técnico)',
        correo: 'lucia.fernandez@example.com',
        empresaId: 'empresa-1',
        rol: 'tecnico',
        aprobado: true,
        zonaTrabajoId: 'zona-norte',
      },
      {
        id: 'user-4',
        nombre: 'Javier Martinez (Vendedor)',
        correo: 'javier.martinez@example.com',
        empresaId: 'empresa-1',
        rol: 'vendedor',
        aprobado: true,
        zonaTrabajoId: 'zona-norte',
      },
      {
        id: 'user-5',
        nombre: 'Elena Gómez (Cliente)',
        correo: 'elena.gomez@constructora.com',
        empresaId: 'empresa-1',
        rol: 'cliente',
        aprobado: true,
        zonaTrabajoId: 'zona-norte',
        clienteId: 'cliente-1',
      },
        {
        id: 'user-6',
        nombre: 'Pedro Pascal (Admin Regional)',
        correo: 'pedro.pascal@example.com',
        empresaId: 'empresa-1',
        rol: 'admin_regional',
        aprobado: true,
        zonaTrabajoId: 'zona-sur',
      },
      {
        id: 'user-7',
        nombre: 'Maria López (Pendiente)',
        correo: 'maria.lopez@example.com',
        empresaId: 'empresa-1',
        rol: 'no_asignado',
        aprobado: false,
      },
      {
        id: 'user-8',
        nombre: 'Sergio Torres (Pendiente)',
        correo: 'sergio.torres@example.com',
        empresaId: 'empresa-1',
        rol: 'no_asignado',
        aprobado: false,
      },
       {
        id: 'user-9',
        nombre: 'Mario Bros (Técnico)',
        correo: 'mario.bros@example.com',
        empresaId: 'empresa-1',
        rol: 'tecnico',
        aprobado: true,
        zonaTrabajoId: 'zona-sur',
      },
      {
        id: 'user-10',
        nombre: 'Juan Pérez (Cliente)',
        correo: 'juan.perez@andino.com',
        empresaId: 'empresa-1',
        rol: 'cliente',
        aprobado: true,
        zonaTrabajoId: 'zona-norte',
        clienteId: 'cliente-2'
      }
    ] as User[],

    ROLES: [
        { value: 'super_admin', label: 'Súper Administrador' },
        { value: 'admin_regional', label: 'Administrador Regional' },
        { value: 'tecnico', label: 'Técnico' },
        { value: 'vendedor', label: 'Vendedor' },
        { value: 'cliente', label: 'Cliente' },
        { value: 'no_asignado', label: 'No Asignado'}
    ] as { value: UserRole, label: string }[],

    MODULOS: [
        { id: 'ventas', label: 'Ventas' },
        { id: 'mantenimiento', label: 'Mantenimiento' },
        { id: 'instalacion', label: 'Instalación' },
        { id: 'proyectos', label: 'Proyectos' },
        { id: 'almacen', label: 'Almacén' },
        { id: 'inventario', label: 'Inventario'},
        { id: 'soporte', label: 'Soporte' },
        { id: 'tareas', label: 'Tareas' },
        { id: 'documentos', label: 'Documentos' },
        { id: 'financial', label: 'Financiero' },
        { id: 'logistics', label: 'Rutas y Movilidad' },
        { id: 'produccion', label: 'Producción' },
    ] as { id: keyof ModulosERP, label: string }[],

    EQUIPOS: [
        { id: 'eq-001', nombre: 'Ascensor Principal - Torre A', tipo: 'ascensor', clienteId: 'cliente-1', zonaTrabajoId: 'zona-norte', ubicacion: 'Torre A, Lobby - Calle 72 #10-71', fechaInstalacion: '2020-01-15T10:00:00Z', mantenimientoActivo: true, estado: 'instalado', marca: 'Otis', modelo: 'Gen2', numeroSerie: 'SN-A0123', warrantyIds: ['war-001', 'war-003'], qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=eq-001' },
        { id: 'eq-002', nombre: 'Escalera Mecánica - Nivel 2', tipo: 'escalera_mecanica', clienteId: 'cliente-2', zonaTrabajoId: 'zona-norte', ubicacion: 'C.C. Andino, Plazoleta de comidas', fechaInstalacion: '2021-03-20T10:00:00Z', mantenimientoActivo: true, estado: 'en_mantenimiento', marca: 'Schindler', modelo: '9300AE', numeroSerie: 'SN-B4567', warrantyIds: ['war-002'], qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=eq-002' },
        { id: 'eq-003', nombre: 'Ascensor de Carga - Sótano', tipo: 'montacargas', clienteId: 'cliente-1', zonaTrabajoId: 'zona-sur', ubicacion: 'Sótano 2, Muelle de carga - Calle 72 #10-71', fechaInstalacion: '2019-11-10T10:00:00Z', mantenimientoActivo: false, estado: 'fuera_de_servicio', marca: 'Kone', modelo: 'Transys', numeroSerie: 'SN-C8910', warrantyIds: [], qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=eq-003' },
    ] as Equipo[],

    REPORTES_TECNICOS: [
        {
            id: 'rep-001',
            equipoId: 'eq-001',
            clienteId: 'cliente-1',
            tecnicoId: 'user-3',
            zonaTrabajoId: 'zona-norte',
            fechaCreacion: '2024-05-20T10:00:00Z',
            estado: 'aprobado',
            descripcion: 'Se realizó mantenimiento preventivo. Se lubricaron los cables y se verificó el sistema de frenos. Todo funciona correctamente.',
            observaciones: 'El cliente reportó un ruido leve en la puerta, pero no se encontró ninguna anomalía durante la inspección.',
            imagenes: ['https://placehold.co/600x400.png', 'https://placehold.co/600x400.png'],
            firmaSupervisor: 'https://placehold.co/200x100.png',
            aprobadoPorId: 'user-2',
            fechaAprobacion: '2024-05-21T11:00:00Z',
            historialCambios: [
                { fecha: '2024-05-20T10:00:00Z', usuarioId: 'user-3', accion: 'Creación del reporte' },
                { fecha: '2024-05-20T14:30:00Z', usuarioId: 'user-3', accion: 'Enviado a revisión' },
                { fecha: '2024-05-21T11:00:00Z', usuarioId: 'user-2', accion: 'Reporte aprobado' }
            ],
            resumenIA: 'Se completó el mantenimiento de rutina del Ascensor Principal. Se revisaron y lubricaron los componentes clave para asegurar un funcionamiento óptimo y seguro.',
            documentoUrl: '/path/to/document.pdf',
            enviadoAlCliente: true,
            estadoFirmaCliente: 'firmado',
            firmaTecnico: placeholderSignatureData('2024-05-20T10:05:00Z', 4.7110, -74.0721),
            firmaCliente: placeholderSignatureData('2024-05-21T14:00:00Z', 4.7112, -74.0723),
        },
        {
            id: 'rep-002',
            equipoId: 'eq-002',
            clienteId: 'cliente-2',
            tecnicoId: 'user-3',
            zonaTrabajoId: 'zona-norte',
            fechaCreacion: '2024-05-22T09:00:00Z',
            estado: 'aprobado',
            descripcion: 'Se atendió llamado por detención inesperada. Se encontró sensor de paso obstruido. Se limpió y se realizaron pruebas.',
            observaciones: 'Recomendar al cliente la instalación de barreras de protección para evitar obstrucciones futuras.',
            imagenes: ['https://placehold.co/600x400.png'],
            historialCambios: [
                { fecha: '2024-05-22T09:00:00Z', usuarioId: 'user-3', accion: 'Creación del reporte' },
                { fecha: '2024-05-22T11:20:00Z', usuarioId: 'user-3', accion: 'Enviado a revisión' }
            ],
            enviadoAlCliente: true,
            estadoFirmaCliente: 'pendiente',
            firmaTecnico: placeholderSignatureData('2024-05-22T09:05:00Z', 4.6675, -74.0560),
        },
        {
            id: 'rep-003',
            equipoId: 'eq-003',
            clienteId: 'cliente-1',
            tecnicoId: 'user-9',
            zonaTrabajoId: 'zona-sur',
            fechaCreacion: '2024-05-23T15:00:00Z',
            estado: 'rechazado',
            descripcion: 'Cambio de aceite y revisión de motor. No se pudo completar la tarea por falta de repuestos.',
            observaciones: 'Se solicitó el repuesto (filtro de aceite modelo X-5) al almacén. Se reprogramará la visita.',
            imagenes: ['https://placehold.co/600x400.png'],
            historialCambios: [
                { fecha: '2024-05-23T15:00:00Z', usuarioId: 'user-9', accion: 'Creación del reporte' },
                { fecha: '2024-05-23T16:00:00Z', usuarioId: 'user-9', accion: 'Enviado a revisión' },
                { fecha: '2024-05-24T09:00:00Z', usuarioId: 'user-6', accion: 'Reporte rechazado', comentario: 'Por favor, adjuntar número de solicitud de repuesto.' }
            ],
            enviadoAlCliente: false,
        },
        {
            id: 'rep-004',
            equipoId: 'eq-001',
            clienteId: 'cliente-1',
            tecnicoId: 'user-9',
            zonaTrabajoId: 'zona-sur',
            fechaCreacion: '2024-05-25T12:00:00Z',
            estado: 'pendiente',
            descripcion: 'Inspección visual programada.',
            observaciones: '',
            imagenes: [],
            historialCambios: [
                { fecha: '2024-05-25T12:00:00Z', usuarioId: 'user-9', accion: 'Creación del reporte' }
            ],
            enviadoAlCliente: false,
        }
    ] as ReporteTecnico[],

    COTIZACIONES: [
        {
            id: 'cot-001',
            clienteId: 'cliente-1',
            vendedorId: 'user-4',
            zonaTrabajoId: 'zona-norte',
            fechaCreacion: '2024-05-15T10:00:00Z',
            fechaVencimiento: '2024-06-15T10:00:00Z',
            estado: 'aprobada',
            conceptos: [
                { id: 'c-1-1', descripcion: 'Modernización de cabina de ascensor', cantidad: 1, valorUnitario: 15000000, subtotal: 15000000 },
                { id: 'c-1-2', descripcion: 'Instalación de sistema de control de acceso', cantidad: 1, valorUnitario: 5000000, subtotal: 5000000 },
            ],
            valorTotal: 20000000,
            moneda: 'COP',
            comentariosVendedor: 'Oferta especial válida por 30 días.',
            comentariosCliente: 'Aprobado. Por favor, iniciar el proyecto lo antes posible.',
            documentoUrl: '/path/to/quote.pdf',
            aprobadaPorCliente: true,
            fechaAprobacion: '2024-05-20T11:00:00Z',
            historialCambios: [
                { fecha: '2024-05-15T10:00:00Z', usuarioId: 'user-4', accion: 'Creación de cotización' },
                { fecha: '2024-05-15T11:00:00Z', usuarioId: 'user-4', accion: 'Enviada a cliente' },
                { fecha: '2024-05-20T11:00:00Z', usuarioId: 'user-5', accion: 'Aprobada por cliente' }
            ],
            asociadaAProyecto: true,
            proyectoId: 'proy-001',
        },
        {
            id: 'cot-002',
            clienteId: 'cliente-1',
            vendedorId: 'user-4',
            zonaTrabajoId: 'zona-norte',
            fechaCreacion: '2024-05-25T14:00:00Z',
            fechaVencimiento: '2024-06-25T14:00:00Z',
            estado: 'pendiente',
            conceptos: [
                { id: 'c-2-1', descripcion: 'Contrato de mantenimiento preventivo anual', cantidad: 2, valorUnitario: 1200000, subtotal: 2400000 },
            ],
            valorTotal: 2400000,
            moneda: 'COP',
            comentariosVendedor: 'Incluye 4 visitas trimestrales por equipo.',
            historialCambios: [
                 { fecha: '2024-05-25T14:00:00Z', usuarioId: 'user-4', accion: 'Creación de cotización' },
                 { fecha: '2024-05-25T14:05:00Z', usuarioId: 'user-4', accion: 'Enviada a cliente' },
            ],
            aprobadaPorCliente: false,
            asociadaAProyecto: false,
        },
    ] as Cotizacion[],
    
    PROYECTOS: [
        {
            id: 'proy-001',
            nombre: 'Modernización Ascensor Principal Constructora Capital',
            cotizacionId: 'cot-001',
            clienteId: 'cliente-1',
            zonaTrabajoId: 'zona-norte',
            tipoServicio: 'modernizacion',
            fechaInicioEstimada: '2024-06-01T08:00:00Z',
            fechaFinEstimada: '2024-06-25T17:00:00Z',
            estado: 'en_progreso',
            asignadoPorId: 'user-2',
            tecnicosAsignados: ['user-3', 'user-9'],
            materialesRequeridos: [
                { id: 'mat-1-1', nombre: 'Paneles de cabina de acero inoxidable', cantidad: 4, unidad: 'unidades', entregado: true },
                { id: 'mat-1-2', nombre: 'Controlador de acceso biométrico', cantidad: 1, unidad: 'unidad', entregado: true },
                { id: 'mat-1-3', nombre: 'Cableado estructurado', cantidad: 50, unidad: 'metros', entregado: false },
            ],
            fases: [
                { id: 'fase-1-1', titulo: 'Planificación y Diseño', descripcion: 'Reuniones con cliente y diseño de la solución.', orden: 1, fechaInicioEstimada: '2024-06-01T00:00:00Z', fechaFinEstimada: '2024-06-05T00:00:00Z', estado: 'completada' },
                { id: 'fase-1-2', titulo: 'Compra de Materiales', descripcion: 'Adquisición de todos los componentes necesarios.', orden: 2, fechaInicioEstimada: '2024-06-06T00:00:00Z', fechaFinEstimada: '2024-06-10T00:00:00Z', estado: 'en_progreso' },
                { id: 'fase-1-3', titulo: 'Instalación en Sitio', descripcion: 'Trabajo de campo para instalar los componentes.', orden: 3, fechaInicioEstimada: '2024-06-11T00:00:00Z', fechaFinEstimada: '2024-06-20T00:00:00Z', estado: 'pendiente' },
                { id: 'fase-1-4', titulo: 'Pruebas y Entrega', descripcion: 'Verificación final y entrega al cliente.', orden: 4, fechaInicioEstimada: '2024-06-21T00:00:00Z', fechaFinEstimada: '2024-06-25T00:00:00Z', estado: 'pendiente' },
            ],
            reportesRelacionados: ['rep-001'],
            comentariosInternos: 'Cliente solicitó máxima celeridad. Prioridad alta.',
            progreso: 45,
        },
        {
            id: 'proy-002',
            nombre: 'Mantenimiento Preventivo Anual C.C. Andino',
            clienteId: 'cliente-2',
            zonaTrabajoId: 'zona-norte',
            tipoServicio: 'mantenimiento',
            fechaInicioEstimada: '2024-07-01T08:00:00Z',
            fechaFinEstimada: '2024-07-05T17:00:00Z',
            estado: 'planificacion',
            asignadoPorId: 'user-2',
            tecnicosAsignados: ['user-3'],
            materialesRequeridos: [],
            fases: [
                { id: 'fase-2-1', titulo: 'Visita de Inspección', descripcion: 'Revisión inicial y planificación.', orden: 1, fechaInicioEstimada: '2024-07-01T00:00:00Z', fechaFinEstimada: '2024-07-01T00:00:00Z', estado: 'pendiente' },
            ],
            reportesRelacionados: [],
            progreso: 0,
        }
    ] as Proyecto[],

    PQRS: [
        { 
            id: 'pqrs-1', 
            clienteId: 'cliente-1', 
            usuarioId: 'user-5',
            equipoId: 'eq-001', 
            titulo: 'Ruido extraño en ascensor Torre A', 
            descripcion: 'Desde hace dos días el ascensor principal hace un ruido metálico al subir del piso 5. Es muy molesto y preocupante. Necesito que lo revisen urgente.', 
            estado: 'en_progreso', 
            fechaCreacion: '2024-05-28T10:00:00Z',
            tipo: 'queja',
            revisadoPorHumano: true,
            historialCambios: [
                { fecha: '2024-05-28T10:00:00Z', usuarioId: 'user-5', accion: 'Creación de ticket' },
                { fecha: '2024-05-28T10:05:00Z', usuarioId: 'user-2', accion: 'Ticket asignado y en revisión' },
            ],
            sentimentAnalysis: {
                sentiment: 'negativo',
                keywords: ['ruido', 'extraño', 'urgente'],
                reasoning: 'El cliente expresa preocupación y urgencia por un ruido anómalo en el equipo.'
            }
        },
        { 
            id: 'pqrs-2', 
            clienteId: 'cliente-1', 
            usuarioId: 'user-5',
            titulo: 'Solicitud de certificado de mantenimiento', 
            descripcion: 'Necesito el certificado del último mantenimiento para presentarlo a la aseguradora.', 
            estado: 'cerrado', 
            fechaCreacion: '2024-05-20T11:00:00Z', 
            tipo: 'peticion',
            respuestaAdministrador: 'Certificado enviado a su correo electrónico. Se adjunta copia aquí también.', 
            fechaRespuesta: '2024-05-21T09:00:00Z',
            respondidaPorId: 'user-2',
            revisadoPorHumano: true,
            historialCambios: [
                 { fecha: '2024-05-20T11:00:00Z', usuarioId: 'user-5', accion: 'Creación de ticket' },
                 { fecha: '2024-05-21T09:00:00Z', usuarioId: 'user-2', accion: 'Respuesta enviada y ticket cerrado' },
            ]
        },
        { 
            id: 'pqrs-3', 
            clienteId: 'cliente-2',
            usuarioId: 'user-10', 
            equipoId: 'eq-002', 
            titulo: 'Escalera detenida', 
            estado: 'abierto', 
            fechaCreacion: '2024-05-29T18:00:00Z',
            descripcion: `La escalera de la plazoleta de comidas, que da al cine, se detuvo de repente. Había mucha gente y fue un inconveniente. Necesitamos una revisión urgente.`,
            tipo: 'reclamo',
            revisadoPorHumano: false,
            respuestaIA: 'Hemos detectado que podría tratarse de una obstrucción en el sensor de paso. Ya hemos notificado a un técnico para que revise la incidencia. El tiempo de respuesta estimado es de 2 horas.',
            historialCambios: [
                { fecha: '2024-05-29T18:00:00Z', usuarioId: 'user-10', accion: 'Creación de ticket' },
                { fecha: '2024-05-29T18:01:00Z', usuarioId: 'sistema', accion: 'Respuesta automática de IA generada' },
            ]
        },
    ] as Pqrs[],

    PAGOS: [
        { id: 'pago-1', clienteId: 'cliente-1', facturaId: 'FACT-2024-123', descripcion: 'Servicio de modernización - Proyecto PROY-001', valor: 20000000, moneda: 'COP', fechaEmision: '2024-05-21T09:00:00Z', fechaVencimiento: '2024-06-20T09:00:00Z', estado: 'pendiente', metodoPago: 'transferencia', cotizacionId: 'cot-001' },
        { id: 'pago-2', clienteId: 'cliente-1', facturaId: 'FACT-2024-101', descripcion: 'Mantenimiento Preventivo Q1', valor: 1850000, moneda: 'COP', fechaEmision: '2024-04-15T09:00:00Z', fechaVencimiento: '2024-05-15T09:00:00Z', fechaPago: '2024-05-10T09:00:00Z', estado: 'pagado', metodoPago: 'tarjeta_credito', facturaUrl: '#', comprobanteUrl: '#' },
        { id: 'pago-3', clienteId: 'cliente-2', facturaId: 'FACT-2024-115', descripcion: 'Contrato de mantenimiento anual', valor: 2400000, moneda: 'COP', fechaEmision: '2024-05-01T09:00:00Z', fechaVencimiento: '2024-05-31T09:00:00Z', estado: 'vencido' },
        { id: 'pago-4', clienteId: 'cliente-1', facturaId: 'FACT-2024-098', descripcion: 'Reparación de emergencia', valor: 750000, moneda: 'COP', fechaEmision: '2024-03-10T09:00:00Z', fechaVencimiento: '2024-04-09T09:00:00Z', fechaPago: '2024-04-11T09:00:00Z', estado: 'pagado', metodoPago: 'transferencia', facturaUrl: '#', comprobanteUrl: '#' },
        { id: 'pago-5', clienteId: 'cliente-2', facturaId: 'FACT-2024-120', descripcion: 'Instalación de rampa de acceso', valor: 8000000, moneda: 'COP', fechaEmision: '2024-05-18T09:00:00Z', fechaVencimiento: '2024-06-17T09:00:00Z', estado: 'pendiente' },
    ] as Pago[],

    FAQ_DATA: [
        { id: 'faq-1', pregunta: '¿Cómo puedo ver mi historial de mantenimiento?', respuesta: 'Puedes ver todo el historial de mantenimiento de tus equipos en el Portal del Cliente, en la sección "Mis Equipos". Selecciona un equipo y luego haz clic en "Ver Historial".', tags: ['historial', 'mantenimiento', 'reportes'] },
        { id: 'faq-2', pregunta: '¿Dónde descargo mis facturas?', respuesta: 'Todas tus facturas están disponibles en la sección "Pagos y Facturas" de tu portal. Junto a cada pago, encontrarás un botón para descargar la factura en formato PDF.', tags: ['facturas', 'pagos', 'descargar'] },
        { id: 'faq-3', pregunta: 'Mi ascensor hace un ruido raro, ¿qué hago?', respuesta: 'Si tu equipo presenta un comportamiento inusual, como ruidos o vibraciones, por favor crea un nuevo ticket de soporte (PQRS) en la sección correspondiente de tu portal. Selecciona el tipo "Reclamo" o "Queja" y describe el problema en detalle para que un técnico pueda asistirte a la brevedad.', tags: ['ruido', 'problema', 'ascensor', 'falla'] },
        { id: 'faq-4', pregunta: '¿Cómo apruebo una cotización?', respuesta: 'Ve a la sección "Cotizaciones" en tu portal. Busca la cotización pendiente que deseas aprobar y haz clic en ella. Dentro de los detalles, encontrarás un botón para "Aprobar". También puedes añadir comentarios si es necesario.', tags: ['cotización', 'aprobar', 'ventas'] },
    ] as FaqItem[],

    INVENTARIO: [
        { id: 'inv-001', codigo: 'REP-001', nombre: 'Rodamiento 6204-2RS', descripcion: 'Rodamiento rígido de bolas, sellado por ambos lados.', categoria: 'repuesto', stock: 50, stockMinimo: 10, ubicacionId: 'zona-norte', costoUnitario: 25000, estado: 'activo', imageUrl: 'https://placehold.co/400x400.png' },
        { id: 'inv-002', codigo: 'HER-001', nombre: 'Multímetro Digital', descripcion: 'Multímetro profesional para mediciones eléctricas.', categoria: 'herramienta', stock: 5, stockMinimo: 2, ubicacionId: 'zona-norte', costoUnitario: 350000, estado: 'activo', imageUrl: 'https://placehold.co/400x400.png' },
        { id: 'inv-003', codigo: 'CON-001', nombre: 'Aceite Lubricante 3-en-1', descripcion: 'Lata de 200ml de aceite multiusos.', categoria: 'consumible', stock: 8, stockMinimo: 15, ubicacionId: 'zona-sur', costoUnitario: 12000, estado: 'activo', imageUrl: 'https://placehold.co/400x400.png' },
        { id: 'inv-004', codigo: 'REP-002', nombre: 'Sensor de puerta infrarrojo', descripcion: 'Barrera de seguridad para puertas de ascensor.', categoria: 'repuesto', stock: 0, stockMinimo: 5, ubicacionId: 'zona-norte', costoUnitario: 180000, estado: 'activo', imageUrl: 'https://placehold.co/400x400.png' },
        { id: 'inv-005', codigo: 'HER-002', nombre: 'Juego de llaves Allen', descripcion: 'Set de 12 llaves hexagonales.', categoria: 'herramienta', stock: 10, stockMinimo: 3, ubicacionId: 'zona-sur', costoUnitario: 80000, estado: 'dado_de_baja', imageUrl: 'https://placehold.co/400x400.png' },
    ] as InventarioItem[],

    MOVIMIENTOS_INVENTARIO: [
        { id: 'mov-1', itemId: 'inv-001', tipo: 'entrada', cantidad: 20, fecha: '2024-05-28T10:00:00Z', usuarioId: 'user-2', referencia: 'Compra OC-123' },
        { id: 'mov-2', itemId: 'inv-001', tipo: 'salida', cantidad: 5, fecha: '2024-05-29T14:00:00Z', usuarioId: 'user-3', referencia: 'Rep. REP-001' },
        { id: 'mov-3', itemId: 'inv-003', tipo: 'salida', cantidad: 2, fecha: '2024-05-30T09:00:00Z', usuarioId: 'user-9', referencia: 'Mantenimiento EQ-003' },
    ] as MovimientoInventario[],

    TAREAS_TECNICAS: [
        {
            id: 'task-001',
            title: 'Inspección de seguridad trimestral - Ascensor Torre A',
            description: 'Realizar inspección completa de los sistemas de seguridad, incluyendo frenos, cables y sensores de puerta. Documentar cualquier hallazgo.',
            assignedTo: 'user-3', // Lucía Fernandez
            clienteId: 'cliente-1',
            relatedEquipment: 'eq-001',
            dueDate: '2024-06-15T14:00:00Z', // Changed to have a time
            status: 'pendiente',
            createdAt: '2024-06-01T09:00:00Z',
            updatedAt: '2024-06-01T09:00:00Z',
            attachments: [],
            rescheduleCount: 0,
            durationMinutes: 120,
        },
        {
            id: 'task-002',
            title: 'Atender llamado de emergencia - Escalera Mecánica',
            description: 'Cliente reporta que la escalera mecánica se detuvo. Acudir al sitio para diagnóstico y reparación.',
            assignedTo: 'user-9', // Mario Bros
            clienteId: 'cliente-2',
            relatedEquipment: 'eq-002',
            dueDate: '2024-06-05T11:00:00Z', // Changed to have a time
            status: 'en_curso',
            actualStartTime: '2024-06-05T11:05:00Z',
            createdAt: '2024-06-05T11:00:00Z',
            updatedAt: '2024-06-05T11:00:00Z',
            attachments: [],
            rescheduleCount: 1,
            durationMinutes: 90,
        },
        {
            id: 'task-003',
            title: 'Fase de instalación inicial - Proyecto Modernización',
            description: 'Comenzar con la instalación de los nuevos paneles de cabina y el sistema de control de acceso.',
            assignedTo: 'user-3', // Lucía Fernandez
            clienteId: 'cliente-1',
            relatedProject: 'proy-001',
            relatedEquipment: 'eq-001',
            dueDate: '2024-06-11T09:00:00Z', // Changed to have a time
            status: 'finalizada',
            createdAt: '2024-06-08T09:00:00Z',
            updatedAt: '2024-06-12T14:00:00Z',
            actualStartTime: '2024-06-11T09:10:00Z',
            actualEndTime: '2024-06-11T13:30:00Z',
            attachments: ['https://placehold.co/600x400.png'],
            rescheduleCount: 0,
            durationMinutes: 240,
        },
        {
            id: 'task-004',
            title: 'Diagnóstico Ascensor de Carga',
            description: 'Realizar diagnóstico completo para cotizar reparación del ascensor de carga fuera de servicio.',
            clienteId: 'cliente-1',
            relatedEquipment: 'eq-003',
            dueDate: '2024-07-10T09:00:00Z',
            status: 'pendiente',
            createdAt: '2024-07-01T10:00:00Z',
            updatedAt: '2024-07-01T10:00:00Z',
            attachments: [],
            rescheduleCount: 0,
            durationMinutes: 180,
        }
    ] as TechnicalTask[],

    CALENDAR_EVENTS: [
        // Tareas
        ...[
            {
                id: 'task-001',
                title: 'Inspección de seguridad trimestral - Ascensor Torre A',
                dueDate: '2024-06-15T14:00:00Z',
                durationMinutes: 120,
                assignedTo: 'user-3',
                relatedEquipment: 'eq-001',
                relatedProject: undefined,
                clienteId: 'cliente-1',
                status: 'pendiente'
            },
            {
                id: 'task-002',
                title: 'Atender llamado de emergencia - Escalera Mecánica',
                dueDate: '2024-06-05T11:00:00Z',
                durationMinutes: 90,
                assignedTo: 'user-9',
                relatedEquipment: 'eq-002',
                relatedProject: undefined,
                clienteId: 'cliente-2',
                status: 'en_curso'
            },
            {
                id: 'task-003',
                title: 'Fase de instalación inicial - Proyecto Modernización',
                dueDate: '2024-06-11T09:00:00Z',
                durationMinutes: 240,
                assignedTo: 'user-3',
                relatedEquipment: 'eq-001',
                relatedProject: 'proy-001',
                clienteId: 'cliente-1',
                status: 'finalizada'
            },
            {
                id: 'task-004',
                title: 'Diagnóstico Ascensor de Carga',
                dueDate: '2024-07-10T09:00:00Z',
                durationMinutes: 180,
                assignedTo: undefined,
                relatedEquipment: 'eq-003',
                relatedProject: undefined,
                clienteId: 'cliente-1',
                status: 'pendiente'
            }
        ].map(task => ({
            id: `cal-task-${task.id}`,
            title: task.title,
            start: task.dueDate,
            end: new Date(new Date(task.dueDate).getTime() + (task.durationMinutes || 60) * 60000).toISOString(),
            allDay: false,
            type: 'tarea' as const,
            assignedTo: task.assignedTo,
            relatedEquipment: task.relatedEquipment,
            relatedProject: task.relatedProject,
            clientId: task.clienteId,
            status: task.status === 'finalizada' ? 'finalizado' : 'confirmado',
        })),
        // Proyectos
        ...[
            {
                id: 'proy-001',
                nombre: 'Modernización Ascensor Principal Constructora Capital',
                fechaInicioEstimada: '2024-06-01T08:00:00Z',
                fechaFinEstimada: '2024-06-25T17:00:00Z',
                tecnicosAsignados: ['user-3', 'user-9'],
                clienteId: 'cliente-1',
                estado: 'en_progreso'
            },
            {
                id: 'proy-002',
                nombre: 'Mantenimiento Preventivo Anual C.C. Andino',
                fechaInicioEstimada: '2024-07-01T08:00:00Z',
                fechaFinEstimada: '2024-07-05T17:00:00Z',
                tecnicosAsignados: ['user-3'],
                clienteId: 'cliente-2',
                estado: 'planificacion'
            }
        ].map(proj => ({
            id: `cal-proj-${proj.id}`,
            title: `Proyecto: ${proj.nombre}`,
            start: proj.fechaInicioEstimada,
            end: proj.fechaFinEstimada,
            allDay: true,
            type: 'proyecto' as const,
            assignedTo: proj.tecnicosAsignados[0],
            relatedProject: proj.id,
            clientId: proj.clientId,
            status: proj.estado === 'finalizado' ? 'finalizado' : 'confirmado',
        })),
        // PQRS Urgentes
        ...[
            { 
                id: 'pqrs-3', 
                titulo: 'Escalera detenida', 
                fechaCreacion: '2024-05-29T18:00:00Z',
                equipoId: 'eq-002', 
                clienteId: 'cliente-2'
            }
        ].filter(p => p.titulo).map(p => ({
            id: `cal-pqrs-${p.id}`,
            title: `PQRS Urgente: ${p.titulo}`,
            start: p.fechaCreacion,
            end: new Date(new Date(p.fechaCreacion).getTime() + 60 * 60000).toISOString(),
            allDay: false,
            type: 'pqrs' as const,
            relatedEquipment: p.equipoId,
            clientId: p.clientId,
            status: 'confirmado' as const,
        })),
        // Mantenimientos (ejemplos adicionales)
        {
            id: 'cal-maint-001',
            title: 'Mantenimiento Preventivo EQ-002',
            start: new Date(new Date().getFullYear(), new Date().getMonth(), 10, 10, 0).toISOString(),
            end: new Date(new Date().getFullYear(), new Date().getMonth(), 10, 12, 0).toISOString(),
            allDay: false,
            type: 'mantenimiento',
            assignedTo: 'user-9',
            relatedEquipment: 'eq-002',
            clientId: 'cliente-2',
            status: 'pendiente',
        },
         {
            id: 'cal-maint-002',
            title: 'Mantenimiento Correctivo EQ-001',
            start: new Date(new Date().getFullYear(), new Date().getMonth(), 18, 15, 0).toISOString(),
            end: new Date(new Date().getFullYear(), new Date().getMonth(), 18, 16, 30).toISOString(),
            allDay: false,
            type: 'mantenimiento',
            assignedTo: 'user-3',
            relatedEquipment: 'eq-001',
            clientId: 'cliente-1',
            status: 'finalizado',
        }
    ] as (Omit<CalendarEvent, 'start' | 'end'> & { start: string, end?: string })[],

    DOCUMENTOS: [
        {
            id: 'doc-001',
            nombre: 'Contrato de Mantenimiento Anual 2024',
            clienteId: 'cliente-1',
            tipo: 'Contrato',
            url: '/path/to/document1.pdf',
            fechaSubida: '2024-01-10T10:00:00Z',
            subidoPorId: 'user-4',
            estadoFirmas: 'COMPLETADO',
            firmantes: [
                { usuarioId: 'user-2', rol: 'Admin Regional', estado: 'FIRMADO', fechaFirma: '2024-01-11T10:00:00Z' },
                { usuarioId: 'user-5', rol: 'Cliente', estado: 'FIRMADO', fechaFirma: '2024-01-12T14:00:00Z' }
            ],
            historialAprobacion: [
                { fecha: '2024-01-10T10:00:00Z', usuarioId: 'user-4', accion: 'Documento Creado' },
                { fecha: '2024-01-11T10:00:00Z', usuarioId: 'user-2', accion: 'Firmado por Admin Regional' },
                { fecha: '2024-01-12T14:00:00Z', usuarioId: 'user-5', accion: 'Firmado por Cliente' }
            ],
            hashDocumento: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
        },
        {
            id: 'doc-002',
            nombre: 'Acta de Entrega - Proyecto Modernización',
            clienteId: 'cliente-1',
            tipo: 'Acta',
            url: '/path/to/document2.pdf',
            fechaSubida: '2024-05-28T15:00:00Z',
            subidoPorId: 'user-2',
            estadoFirmas: 'PENDIENTE',
            firmantes: [
                { usuarioId: 'user-3', rol: 'Técnico Líder', estado: 'FIRMADO', fechaFirma: '2024-05-28T16:00:00Z' },
                { usuarioId: 'user-2', rol: 'Supervisor', estado: 'PENDIENTE' },
                { usuarioId: 'user-5', rol: 'Cliente', estado: 'PENDIENTE' }
            ],
            historialAprobacion: [
                { fecha: '2024-05-28T15:00:00Z', usuarioId: 'user-2', accion: 'Documento Creado' },
                { fecha: '2024-05-28T16:00:00Z', usuarioId: 'user-3', accion: 'Firmado por Técnico Líder' },
            ]
        },
        {
            id: 'doc-003',
            nombre: 'Informe de Daños - Escalera CC Andino',
            clienteId: 'cliente-2',
            tipo: 'Informe',
            url: '/path/to/document3.pdf',
            fechaSubida: '2024-05-30T11:00:00Z',
            subidoPorId: 'user-9',
            estadoFirmas: 'RECHAZADO',
            firmantes: [
                { usuarioId: 'user-9', rol: 'Técnico', estado: 'FIRMADO', fechaFirma: '2024-05-30T11:30:00Z' },
                { usuarioId: 'user-6', rol: 'Supervisor', estado: 'RECHAZADO', motivoRechazo: 'Faltan fotos claras del daño principal.', fechaFirma: '2024-05-31T09:00:00Z' }
            ],
            historialAprobacion: [
                { fecha: '2024-05-30T11:00:00Z', usuarioId: 'user-9', accion: 'Documento Creado' },
                { fecha: '2024-05-30T11:30:00Z', usuarioId: 'user-9', accion: 'Firmado por Técnico' },
                { fecha: '2024-05-31T09:00:00Z', usuarioId: 'user-6', accion: 'Rechazado por Supervisor', comentario: 'Faltan fotos claras del daño principal.' },
            ]
        }
    ] as Documento[],

    FINANCIAL_TRANSACTIONS: [
        { id: 'fin-1', type: 'ingreso', category: 'facturacion_proyecto', description: 'Pago inicial Proyecto Modernización', amount: 10000000, date: '2024-05-22T00:00:00Z', relatedProjectId: 'proy-001', relatedClientId: 'cliente-1', zonaTrabajoId: 'zona-norte' },
        { id: 'fin-2', type: 'costo', category: 'materiales', description: 'Compra de paneles de acero', amount: 4500000, date: '2024-06-07T00:00:00Z', relatedProjectId: 'proy-001', zonaTrabajoId: 'zona-norte' },
        { id: 'fin-3', type: 'costo', category: 'mano_de_obra', description: 'Nómina técnico Lucía F. - Mayo', amount: 2500000, date: '2024-05-30T00:00:00Z', tecnicoId: 'user-3', zonaTrabajoId: 'zona-norte' },
        { id: 'fin-4', type: 'costo', category: 'transporte', description: 'Transporte de materiales a sitio', amount: 350000, date: '2024-06-10T00:00:00Z', relatedProjectId: 'proy-001', zonaTrabajoId: 'zona-norte' },
        { id: 'fin-5', type: 'ingreso', category: 'facturacion_servicio', description: 'Mantenimiento preventivo CC Andino', amount: 1200000, date: '2024-04-15T00:00:00Z', relatedClientId: 'cliente-2', relatedTaskId: 'task-002', zonaTrabajoId: 'zona-norte' },
        { id: 'fin-6', type: 'costo', category: 'materiales', description: 'Compra de lubricantes y filtros', amount: 800000, date: '2024-04-10T00:00:00Z', zonaTrabajoId: 'zona-sur' },
        { id: 'fin-7', type: 'costo', category: 'mano_de_obra', description: 'Nómina técnico Mario Bros - Abril', amount: 2500000, date: '2024-04-30T00:00:00Z', tecnicoId: 'user-9', zonaTrabajoId: 'zona-sur' },
        { id: 'fin-8', type: 'ingreso', category: 'facturacion_proyecto', description: 'Anticipo Proyecto Mantenimiento Anual', amount: 1000000, date: '2024-06-03T00:00:00Z', relatedProjectId: 'proy-002', relatedClientId: 'cliente-2', zonaTrabajoId: 'zona-norte' },
    ] as FinancialTransaction[],

    BACKUPS_DATA: [
        { id: 'backup-1', fecha: '2024-05-31T02:00:00Z', usuarioId: 'sistema', empresaId: 'empresa-1', status: 'completado', modulos: ['todo'], tamanoGB: 1.2, hash: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2' },
        { id: 'backup-2', fecha: '2024-05-30T02:00:00Z', usuarioId: 'sistema', empresaId: 'empresa-1', status: 'completado', modulos: ['todo'], tamanoGB: 1.1, hash: 'b2c3d4e5f6g7b2c3d4e5f6g7b2c3d4e5f6g7b2c3d4e5f6g7b2c3d4e5f6g7b2c3' },
        { id: 'backup-3', fecha: '2024-05-29T12:30:00Z', usuarioId: 'user-1', empresaId: 'empresa-1', status: 'fallido', modulos: ['reportes', 'documentos'], tamanoGB: 0.3 },
        { id: 'backup-4', fecha: '2024-05-28T10:15:00Z', usuarioId: 'user-2', empresaId: 'empresa-1', status: 'en_progreso', modulos: ['todo'], tamanoGB: 0.8 },
    ] as Backup[],

    CONTRATOS: [
        {
            id: 'con-001',
            nombre: 'Contrato de Mantenimiento Preventivo Anual - CC Capital',
            clienteId: 'cliente-1',
            tipo: 'mantenimiento_preventivo',
            fechaInicio: '2024-01-01T00:00:00Z',
            fechaFin: '2024-12-31T23:59:59Z',
            estado: 'activo',
            autoRenovacion: true,
            valorMensual: 1500000,
            moneda: 'COP',
            documentoId: 'doc-001',
            equipoIds: ['eq-001', 'eq-003'],
            historial: [
                { fecha: '2023-12-15T10:00:00Z', usuarioId: 'user-4', accion: 'Contrato Creado' },
                { fecha: '2023-12-20T14:00:00Z', usuarioId: 'doc-001', accion: 'Documento Firmado' },
                { fecha: '2024-01-01T00:00:00Z', usuarioId: 'sistema', accion: 'Contrato Activado' },
            ]
        },
        {
            id: 'con-002',
            nombre: 'Garantía Ext de Escalera Mecánica - Andino',
            clienteId: 'cliente-2',
            tipo: 'garantia',
            fechaInicio: '2023-03-20T00:00:00Z',
            fechaFin: '2025-03-19T23:59:59Z',
            estado: 'activo',
            autoRenovacion: false,
            moneda: 'COP',
            documentoId: 'doc-003', // just using another doc for example
            equipoIds: ['eq-002'],
            historial: [
                { fecha: '2023-03-10T10:00:00Z', usuarioId: 'user-4', accion: 'Contrato Creado' },
                { fecha: '2023-03-15T14:00:00Z', usuarioId: 'doc-003', accion: 'Documento Firmado' },
                { fecha: '2023-03-20T00:00:00Z', usuarioId: 'sistema', accion: 'Contrato Activado' },
            ]
        },
        {
            id: 'con-003',
            nombre: 'Contrato de Instalación - Proyecto X',
            clienteId: 'cliente-1',
            tipo: 'instalacion',
            fechaInicio: '2024-06-01T00:00:00Z',
            fechaFin: '2024-08-31T23:59:59Z',
            estado: 'pendiente_firma',
            autoRenovacion: false,
            valorMensual: 8000000,
            moneda: 'COP',
            documentoId: 'doc-002',
            proyectoId: 'proy-001',
            historial: [
                 { fecha: '2024-05-25T10:00:00Z', usuarioId: 'user-4', accion: 'Contrato Creado' },
            ]
        },
    ] as Contract[],

    MAINTENANCE_CAMPAIGNS: [
      {
        id: 'camp-001',
        nombre: 'Revisión Preventiva Ascensores Otis Gen2',
        tipo: 'preventivo',
        status: 'sugerida',
        fechaCreacion: '2024-05-28T00:00:00Z',
        creadaPor: 'ia',
        descripcion: 'Análisis de datos históricos sugiere una alta probabilidad de fallo en rodamientos para equipos con más de 4 años de uso.',
        equipoIds: ['eq-001'],
        zonaTrabajoId: 'zona-norte',
      },
      {
        id: 'camp-002',
        nombre: 'Actualización Firmware Controladores Schindler',
        tipo: 'actualizacion',
        status: 'planificada',
        fechaCreacion: '2024-05-20T00:00:00Z',
        creadaPor: 'usuario',
        usuarioId: 'user-2',
        descripcion: 'Campaña manual para aplicar el último parche de seguridad del fabricante.',
        equipoIds: ['eq-002'],
        zonaTrabajoId: 'zona-norte',
      },
      {
        id: 'camp-003',
        nombre: 'Inspección Equipos Fuera de Servicio',
        tipo: 'inspeccion',
        status: 'en_ejecucion',
        fechaCreacion: '2024-05-15T00:00:00Z',
        creadaPor: 'ia',
        descripcion: 'Equipos marcados como "fuera de servicio" por más de 30 días requieren una inspección para evaluar su estado y posible reactivación.',
        equipoIds: ['eq-003'],
        zonaTrabajoId: 'zona-sur',
      }
    ] as MaintenanceCampaign[],

    GARANTIAS: [
        {
            id: 'war-001',
            nombre: 'Garantía de Fabricante Otis Gen2',
            clienteId: 'cliente-1',
            equipoId: 'eq-001',
            tipo: 'fabricante',
            fechaInicio: '2020-01-15T00:00:00Z',
            fechaFin: '2025-01-14T23:59:59Z',
            estado: 'vigente',
            cobertura: 'Cubre fallos de componentes principales del motor y cabina por 5 años.',
            documentoId: 'doc-001',
        },
        {
            id: 'war-002',
            nombre: 'Garantía de Instalación Schindler',
            clienteId: 'cliente-2',
            equipoId: 'eq-002',
            tipo: 'instalacion',
            fechaInicio: '2021-03-20T00:00:00Z',
            fechaFin: '2024-06-30T23:59:59Z',
            estado: 'por_vencer',
            cobertura: 'Cubre mano de obra y repuestos por defectos de instalación por 3 años.',
            documentoId: 'doc-003',
        },
        {
            id: 'war-003',
            nombre: 'Servicio Extendido de Mantenimiento',
            clienteId: 'cliente-1',
            equipoId: 'eq-001',
            tipo: 'servicio',
            fechaInicio: '2023-01-15T00:00:00Z',
            fechaFin: '2024-01-14T23:59:59Z',
            estado: 'vencida',
            cobertura: 'Plan de servicio extendido que cubría visitas trimestrales.',
        },
    ] as Warranty[],

    INTELLIGENT_MODULES: [
        { id: 'reports', label: 'Reportes Técnicos', description: 'IA para resumir informes y sugerir acciones.' },
        { id: 'quotes', label: 'Cotizaciones', description: 'IA para generar cotizaciones basadas en tareas o proyectos.' },
        { id: 'calendar', label: 'Calendario y Tareas', description: 'IA para asignar técnicos y estimar duraciones.' },
        { id: 'warranties', label: 'Garantías', description: 'IA para enviar alertas predictivas de vencimiento.' },
        { id: 'pqrs', label: 'Tickets (PQRS)', description: 'IA para clasificar tickets y sugerir respuestas.' },
        { id: 'documents', label: 'Gestión Documental', description: 'IA para validar y sugerir flujos de aprobación.' },
        { id: 'inventory', label: 'Inventario', description: 'IA para predecir necesidades de stock y sugerir compras.' },
        { id: 'payments', label: 'Pagos', description: 'IA para validar estados de cuenta y predecir morosidad.' },
        { id: 'financial', label: 'Análisis Financiero', description: 'IA para generar proyecciones y detectar anomalías.' },
        { id: 'logistics', label: 'Rutas y Movilidad', description: 'IA para sugerir y optimizar las rutas de los técnicos.' },
    ] as IntelligentModuleConfig[],

    INTELLIGENT_SETTINGS_DATA: {
        reports: 'assisted',
        quotes: 'manual',
        calendar: 'assisted',
        warranties: 'automated',
        pqrs: 'assisted',
        documents: 'manual',
        inventory: 'assisted',
        payments: 'manual',
        financial: 'assisted',
        logistics: 'assisted',
    } as IntelligentSettings,

    ROUTES_DATA: [
        {
            id: 'route-user-3',
            technicianId: 'user-3',
            date: new Date().toISOString(),
            status: 'en_curso',
            totalDurationMinutes: 300,
            totalDistanceKm: 45,
            stops: [
                { taskId: 'task-003', order: 0, status: 'completada' },
            ]
        }
    ] as Route[],

    TRAINING_COURSES: [
        {
            id: 'curso-tec-01',
            title: 'Protocolos de Seguridad en Altura',
            description: 'Aprende y certifica tus conocimientos sobre los protocolos de seguridad esenciales para trabajar en ascensores y escaleras mecánicas.',
            targetRole: ['tecnico'],
            modules: [
                {
                    id: 'm-1-1',
                    title: 'Introducción a la Seguridad',
                    lessons: [
                        { id: 'l-1-1', title: 'Principios Básicos de Seguridad', type: 'video', durationMinutes: 10 },
                        { id: 'l-1-2', title: 'Equipamiento de Protección Personal (EPP)', type: 'lectura', durationMinutes: 15 },
                    ]
                },
                {
                    id: 'm-1-2',
                    title: 'Procedimientos en Campo',
                    lessons: [
                        { id: 'l-2-1', title: 'Bloqueo y Etiquetado (LOTO)', type: 'video', durationMinutes: 12 },
                        { id: 'l-2-2', title: 'Manejo de Herramientas Eléctricas', type: 'lectura', durationMinutes: 10 },
                    ]
                }
            ],
            quiz: {
                questions: [
                    {
                        id: 'q-1',
                        text: '¿Qué significa LOTO?',
                        options: ['Look Out, Tag Out', 'Lock Out, Tag Out', 'Leave Open, Try Out'],
                        correctAnswer: 'Lock Out, Tag Out'
                    },
                    {
                        id: 'q-2',
                        text: '¿Cuál es el EPP más importante para trabajos en altura?',
                        options: ['Guantes', 'Casco', 'Arnés de seguridad'],
                        correctAnswer: 'Arnés de seguridad'
                    }
                ],
                passingScore: 80,
            }
        },
        {
            id: 'curso-ventas-01',
            title: 'Técnicas de Venta Consultiva para Servicios',
            description: 'Desarrolla habilidades para entender las necesidades del cliente y ofrecer soluciones de mantenimiento y modernización efectivas.',
            targetRole: ['vendedor', 'admin_regional'],
            modules: [
                 {
                    id: 'm-2-1',
                    title: 'Fundamentos de la Venta Consultiva',
                    lessons: [
                        { id: 'l-3-1', title: 'Escucha Activa', type: 'video', durationMinutes: 8 },
                        { id: 'l-3-2', title: 'Identificación de Necesidades', type: 'lectura', durationMinutes: 20 },
                    ]
                },
            ],
            quiz: {
                questions: [
                    {
                        id: 'q-3',
                        text: '¿Cuál es el primer paso en la venta consultiva?',
                        options: ['Presentar el producto', 'Investigar y entender al cliente', 'Negociar el precio'],
                        correctAnswer: 'Investigar y entender al cliente'
                    }
                ],
                passingScore: 75,
            }
        }
    ] as TrainingCourse[],

    MY_TASKS_DATA: [
        { id: 'task1', title: 'Inspeccionar Ascensor en Centro Comercial Central', priority: 'Alta', dueDate: 'Mañana' },
        { id: 'task2', title: 'Seguimiento con cliente sobre Cotización #987', priority: 'Media', dueDate: 'En 3 días' },
        { id: 'task3', title: 'Revisar informe técnico de J. Doe', priority: 'Media', dueDate: 'En 3 días' },
        { id: 'task4', title: 'Ordenar repuestos para Escalera Mecánica #E-45', priority: 'Baja', dueDate: 'Próxima semana' },
        { id: 'task5', title: 'Aprobar nuevo usuario: sales@example.com', priority: 'Alta', dueDate: 'Hoy' },
    ] as MyTask[],

    ORDENES_PRODUCCION: [
        {
            id: 'op-001',
            nombreProducto: 'Cabina de Lujo Modelo A-500',
            proyectoId: 'proy-001',
            clienteId: 'cliente-1',
            responsableId: 'user-2',
            cantidad: 1,
            estado: 'en_produccion',
            progreso: 60,
            fechaInicioEstimada: '2024-06-10T00:00:00Z',
            fechaEntregaEstimada: '2024-07-10T00:00:00Z',
            etapas: [
                { id: 'e-1', titulo: 'Diseño y Aprobación de Planos', descripcion: 'Creación de planos CAD y aprobación del cliente.', orden: 1, tipo: 'diseno', fechaInicioEstimada: '2024-06-10T00:00:00Z', fechaFinEstimada: '2024-06-15T00:00:00Z', estado: 'completada' },
                { id: 'e-2', titulo: 'Ensamblaje Estructural', descripcion: 'Montaje de la estructura principal de la cabina.', orden: 2, tipo: 'ensamblaje', fechaInicioEstimada: '2024-06-16T00:00:00Z', fechaFinEstimada: '2024-06-25T00:00:00Z', estado: 'en_progreso' },
                { id: 'e-3', titulo: 'Instalación de Componentes Eléctricos', descripcion: 'Cableado, panel de control y luces.', orden: 3, tipo: 'ensamblaje', fechaInicioEstimada: '2024-06-26T00:00:00Z', fechaFinEstimada: '2024-06-30T00:00:00Z', estado: 'pendiente' },
                { id: 'e-4', titulo: 'Pruebas de Funcionalidad', descripcion: 'Verificación de todos los sistemas.', orden: 4, tipo: 'pruebas', fechaInicioEstimada: '2024-07-01T00:00:00Z', fechaFinEstimada: '2024-07-03T00:00:00Z', estado: 'pendiente' },
                { id: 'e-5', titulo: 'Control de Calidad Final', descripcion: 'Inspección de acabados y seguridad.', orden: 5, tipo: 'calidad', fechaInicioEstimada: '2024-07-04T00:00:00Z', fechaFinEstimada: '2024-07-05T00:00:00Z', estado: 'pendiente' },
                { id: 'e-6', titulo: 'Empaque y Entrega', descripcion: 'Preparación para envío a sitio.', orden: 6, tipo: 'entrega', fechaInicioEstimada: '2024-07-08T00:00:00Z', fechaFinEstimada: '2024-07-10T00:00:00Z', estado: 'pendiente' },
            ],
            costos: {
              directos: { manoObra: 3000000, maquinaria: 1000000, insumos: 2000000, repuestos: 2000000 },
              indirectos: { administrativos: 2500000, otros: 1000000 },
              total: 11500000
            },
            entregas: []
        },
        {
            id: 'op-002',
            nombreProducto: 'Set de 50 Sensores de Puerta IR-2',
            clienteId: 'cliente-2',
            responsableId: 'user-6',
            cantidad: 50,
            estado: 'lista_para_entrega',
            progreso: 100,
            fechaInicioEstimada: '2024-05-15T00:00:00Z',
            fechaEntregaEstimada: '2024-05-30T00:00:00Z',
            etapas: [
                 { id: 'e-2-1', titulo: 'Ensamblaje de Sensores', descripcion: 'Montaje de componentes electrónicos.', orden: 1, tipo: 'ensamblaje', fechaInicioEstimada: '2024-05-15T00:00:00Z', fechaFinEstimada: '2024-05-25T00:00:00Z', estado: 'completada' },
                 { id: 'e-2-2', titulo: 'Pruebas de Lote', descripcion: 'Verificación de funcionamiento de una muestra.', orden: 2, tipo: 'pruebas', fechaInicioEstimada: '2024-05-26T00:00:00Z', fechaFinEstimada: '2024-05-27T00:00:00Z', estado: 'completada' },
                 { id: 'e-2-3', titulo: 'Control de Calidad y Empaque', descripcion: 'Inspección final y empaque.', orden: 3, tipo: 'calidad', fechaInicioEstimada: '2024-05-28T00:00:00Z', fechaFinEstimada: '2024-05-29T00:00:00Z', estado: 'completada' },
            ],
            costos: {
              directos: { manoObra: 1500000, maquinaria: 500000, insumos: 2500000, repuestos: 0 },
              indirectos: { administrativos: 800000, otros: 400000 },
              total: 5700000
            },
            entregas: []
        }
    ] as OrdenProduccion[],
    
    ORDENES_INSTALACION: [
      {
        id: 'inst-001',
        nombre: 'Instalación de Ascensor en Torre A',
        empresaId: 'empresa-1',
        clienteId: 'cliente-1',
        proyectoId: 'proy-001',
        ordenProduccionId: 'op-001',
        equipoId: 'eq-001',
        responsableId: 'user-2',
        estado: 'completada',
        etapas: [
          { id: 'etapa-i-1', nombre: 'Preparación del Sitio', descripcion: 'Asegurar área y materiales', responsableId: 'user-3', fechaInicio: '2024-06-20T00:00:00Z', fechaFin: '2024-06-21T00:00:00Z', estado: 'completada', evidencias: [] },
          { id: 'etapa-i-2', nombre: 'Montaje de Rieles y Máquina', descripcion: 'Instalación de la estructura principal', responsableId: 'user-3', fechaInicio: '2024-06-22T00:00:00Z', fechaFin: '2024-06-25T00:00:00Z', estado: 'completada', evidencias: [] },
          { id: 'etapa-i-3', nombre: 'Instalación de Cabina y Puertas', descripcion: 'Montaje de cabina y sistemas de puertas', responsableId: 'user-9', fechaInicio: '2024-06-26T00:00:00Z', fechaFin: '2024-06-30T00:00:00Z', estado: 'completada', evidencias: [] },
          { id: 'etapa-i-4', nombre: 'Conexiones Eléctricas y Pruebas', descripcion: 'Cableado y pruebas de seguridad', responsableId: 'user-3', fechaInicio: '2024-07-01T00:00:00Z', fechaFin: '2024-07-05T00:00:00Z', estado: 'completada', evidencias: [] }
        ],
        progreso: 100,
        auditoriaInstalacion: {
          auditorId: 'user-1',
          fecha: '2024-07-06T00:00:00Z',
          aprobada: true,
          comentarios: 'La instalación cumple con todos los estándares de calidad y seguridad. El cliente está satisfecho.'
        },
        documentacion: []
      }
    ] as OrdenInstalacion[],
    
    PLANTILLAS_PROCESOS: {
      'proc-qc-01': {
        id: 'proc-qc-01',
        name: 'Control de Calidad de Producción',
        description: 'Proceso estándar para validar la calidad de un componente fabricado antes de la entrega.',
        appliesTo: ['production'],
        versiones: {
          'v1': TEMPLATE_PROC_QC_01_V1
        }
      },
      'proc-install-audit-01': {
         id: 'proc-install-audit-01',
          name: 'Auditoría de Entrega de Instalación',
          description: 'Checklist para la entrega final de una instalación al cliente.',
          appliesTo: ['instalacion'],
        versiones: {
          'v1': TEMPLATE_PROC_INSTALL_AUDIT_01_V1
        }
      },
      'proc-maint-audit-01': {
        id: 'proc-maint-audit-01',
        name: 'Auditoría Post-Mantenimiento',
        description: 'Verifica la calidad y cierre de una orden de mantenimiento.',
        appliesTo: ['mantenimiento'],
        versiones: {
            'v1': TEMPLATE_PROC_MAINT_AUDIT_01_V1
        }
      }
    } as Record<string, DynamicProcessTemplate>,
    
    DYNAMIC_PROCESS_INSTANCES: [
      {
        id: 'inst-qc-001',
        templateId: 'proc-qc-01',
        templateVersion: 'v1',
        estado: 'en_progreso',
        origen: 'produccion',
        origenId: 'op-001',
        iniciadoPor: 'user-2',
        fechaInicio: new Date().toISOString(),
        fechaActualizacion: new Date().toISOString(),
        currentStage: 0,
        currentStep: 0,
        formData: {},
        history: [{
          timestamp: new Date().toISOString(),
          userId: 'user-2',
          rol: 'admin_regional',
          action: 'proceso_iniciado',
          details: 'Se inició el proceso de control de calidad para la orden OP-001.',
          stage: 0,
          step: 0,
        }]
      }
    ] as DynamicProcessInstance[],
    
    ORDENES_MANTENIMIENTO: [
        {
            id: 'maint-001',
            empresaId: 'empresa-1',
            equipoId: 'eq-001',
            tipo: 'preventivo',
            estado: 'finalizado',
            prioridad: 'media',
            descripcionProblema: 'Mantenimiento preventivo programado para Q2 2024.',
            tecnicoAsignadoId: 'user-3',
            coordinadorId: 'user-2',
            fechaProgramada: '2024-06-15T14:00:00Z',
            fechaInicio: '2024-06-15T14:05:00Z',
            fechaCierre: '2024-06-15T16:30:00Z',
            actividades: [
                { id: 'act-1-1', nombre: 'Revisión de frenos', descripcion: 'Verificar desgaste de zapatas.', realizada: true },
                { id: 'act-1-2', nombre: 'Lubricación de rieles', descripcion: 'Aplicar lubricante en guías.', realizada: true },
            ],
            repuestosUtilizados: [],
            documentosAdjuntos: [
                {id: 'doc-m-1', nombre: 'foto_evidencia.jpg', url: '#', tipo: 'foto'}
            ],
            observaciones: 'Todo en orden. Se recomienda próxima revisión en 3 meses.',
            firmadoPorCliente: true,
            firmaClienteURL: placeholderSignatureUrl,
        },
        {
            id: 'maint-002',
            empresaId: 'empresa-1',
            equipoId: 'eq-002',
            tipo: 'correctivo',
            estado: 'en_proceso',
            prioridad: 'alta',
            descripcionProblema: 'La escalera se detuvo inesperadamente. Código de error 503 en pantalla.',
            tecnicoAsignadoId: 'user-9',
            coordinadorId: 'user-2',
            fechaProgramada: '2024-06-10T09:00:00Z',
            fechaInicio: '2024-06-10T09:15:00Z',
            actividades: [
                { id: 'act-2-1', nombre: 'Diagnóstico inicial', descripcion: 'Verificar código de error.', realizada: true },
                { id: 'act-2-2', nombre: 'Reemplazo de sensor', descripcion: 'Cambiar sensor de paso S-23.', realizada: false },
            ],
            repuestosUtilizados: [],
            documentosAdjuntos: [],
        }
    ] as OrdenMantenimiento[],
    
    PLANTILLAS_MANTENIMIENTO: [
        {
            id: 'plant-prev-01',
            nombre: 'Checklist Preventivo Mensual - Ascensores',
            empresaId: 'empresa-1',
            tipo: 'preventivo',
            campos: [
                { tipo: 'checkbox', etiqueta: 'Revisión y limpieza de foso', obligatorio: true },
                { tipo: 'checkbox', etiqueta: 'Verificación de nivel de aceite', obligatorio: true },
                { tipo: 'checkbox', etiqueta: 'Prueba de sistema de frenos', obligatorio: true },
                { tipo: 'foto', etiqueta: 'Foto del cuarto de máquinas', obligatorio: true },
                { tipo: 'firma', etiqueta: 'Firma del técnico responsable', obligatorio: true },
            ],
            creadoPor: 'user-1',
            creadoEn: new Date().toISOString()
        }
    ] as PlantillaMantenimiento[],
    
    AUDITORIAS_MANTENIMIENTO: [
        {
            id: 'audit-maint-001',
            ordenMantenimientoId: 'maint-001',
            empresaId: 'empresa-1',
            evaluadorId: 'user-2',
            checklist: [
                { pregunta: '¿El técnico utilizó el EPP completo?', respuesta: true },
                { pregunta: '¿Se dejó el área de trabajo limpia y ordenada?', respuesta: true },
            ],
            observaciones: 'El trabajo se realizó de manera eficiente y profesional. El cliente quedó satisfecho con el servicio.',
            fecha: new Date().toISOString(),
            resultado: 'aprobado'
        }
    ] as AuditoriaMantenimiento[],
};

export const DB_DATA: { [key: string]: typeof EMPRESA_1_DATA } = {
    'empresa-1': EMPRESA_1_DATA,
};

// --- Static Data (Not per-company) ---

export const FAQ_DATA: FaqItem[] = EMPRESA_1_DATA.FAQ_DATA;
export const INVENTARIO: InventarioItem[] = EMPRESA_1_DATA.INVENTARIO;
export const MOVIMIENTOS_INVENTARIO: MovimientoInventario[] = EMPRESA_1_DATA.MOVIMIENTOS_INVENTARIO;
export const TAREAS_TECNICAS: TechnicalTask[] = EMPRESA_1_DATA.TAREAS_TECNICAS;
export const CALENDAR_EVENTS: (Omit<CalendarEvent, 'start' | 'end'> & { start: string, end?: string })[] = EMPRESA_1_DATA.CALENDAR_EVENTS;
export const DOCUMENTOS: Documento[] = EMPRESA_1_DATA.DOCUMENTOS;
export const FINANCIAL_TRANSACTIONS: FinancialTransaction[] = EMPRESA_1_DATA.FINANCIAL_TRANSACTIONS;
export const BACKUPS_DATA: Backup[] = EMPRESA_1_DATA.BACKUPS_DATA;
export const CONTRATOS: Contract[] = EMPRESA_1_DATA.CONTRATOS;
export const MAINTENANCE_CAMPAIGNS: MaintenanceCampaign[] = EMPRESA_1_DATA.MAINTENANCE_CAMPAIGNS;
export const GARANTIAS: Warranty[] = EMPRESA_1_DATA.GARANTIAS;
export const INTELLIGENT_MODULES: IntelligentModuleConfig[] = EMPRESA_1_DATA.INTELLIGENT_MODULES;
export const INTELLIGENT_SETTINGS_DATA: IntelligentSettings = EMPRESA_1_DATA.INTELLIGENT_SETTINGS_DATA;
export const ROUTES_DATA: Route[] = EMPRESA_1_DATA.ROUTES_DATA;
export const TRAINING_COURSES: TrainingCourse[] = EMPRESA_1_DATA.TRAINING_COURSES;
export const MY_TASKS_DATA: MyTask[] = EMPRESA_1_DATA.MY_TASKS_DATA;

// Keep these separate as they are not company-specific configurations
export const CLIENTES: Cliente[] = EMPRESA_1_DATA.CLIENTES;
export const EQUIPOS: Equipo[] = EMPRESA_1_DATA.EQUIPOS;
export const REPORTES_TECNICOS: ReporteTecnico[] = EMPRESA_1_DATA.REPORTES_TECNICOS;
export const COTIZACIONES: Cotizacion[] = EMPRESA_1_DATA.COTIZACIONES;
export const PROYECTOS: Proyecto[] = EMPRESA_1_DATA.PROYECTOS;
export const PQRS: Pqrs[] = EMPRESA_1_DATA.PQRS;
export const PAGOS: Pago[] = EMPRESA_1_DATA.PAGOS;
export const USUARIOS: User[] = EMPRESA_1_DATA.USUARIOS;
export const ZONAS_DE_TRABAJO: WorkZone[] = EMPRESA_1_DATA.ZONAS_DE_TRABAJO;
export const ROLES: { value: UserRole, label: string }[] = EMPRESA_1_DATA.ROLES;
