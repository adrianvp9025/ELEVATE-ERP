import { DB_DATA } from '@/lib/data';
import type { User, UserRole } from '@/lib/types';

// En una aplicación real, esto provendría de Firebase Auth context o una sesión del lado del servidor.
// Cambia este ID para simular el inicio de sesión de diferentes usuarios.
const SIMULATED_USER_ID = 'user-1'; // user-1: Super Admin, user-2: Admin Regional, user-5: Cliente
const SIMULATED_EMPRESA_ID = 'empresa-1'; // Fijo para esta demo, pero podría ser dinámico.

// Función para simular la obtención del contexto de usuario autenticado en el SERVIDOR
export async function getAuthUserContext() {
  // En una app real, verificarías el token de sesión (desde cookies) y obtendrías los datos del usuario.
  const user = DB_DATA[SIMULATED_EMPRESA_ID]?.USUARIOS.find(u => u.id === SIMULATED_USER_ID);

  if (!user || !user.aprobado) {
    // Si el usuario no existe o no está aprobado, se considera no autenticado.
    return { uid: null, empresaId: null, rol: null };
  }
  
  return {
    uid: user.id,
    empresaId: user.empresaId,
    rol: user.rol as UserRole,
  };
}

// Función para obtener el ID de la empresa del usuario actual en el CLIENTE
export function getCurrentEmpresaId(): string {
  // En una app real, esto se derivaría de la sesión del usuario o de un token JWT en el cliente.
  return SIMULATED_EMPRESA_ID;
}

// Función para obtener el objeto del usuario actual en el CLIENTE
export function getCurrentUser(): User | undefined {
  const empresaId = getCurrentEmpresaId();
  const companyData = DB_DATA[empresaId];
  if (!companyData) return undefined;

  // Esta función es principalmente para componentes de cliente, simula el usuario logueado.
  return companyData.USUARIOS.find(u => u.id === SIMULATED_USER_ID);
}

// Función para obtener todos los datos de una empresa específica.
export function getCompanyData(empresaId: string) {
    const data = DB_DATA[empresaId];
    if (!data) {
        // En una app real, esto debería lanzar un error o manejar una empresa no encontrada.
        console.error(`No se encontraron datos para la empresa ID: ${empresaId}`);
        // Devolvemos una estructura vacía para evitar que la app se rompa en la demo.
        return {
            CLIENTES: [], ZONAS_DE_TRABAJO: [], USUARIOS: [], ROLES: [], MODULOS: [],
            EQUIPOS: [], REPORTES_TECNICOS: [], COTIZACIONES: [], PROYECTOS: [],
            PQRS: [], PAGOS: [], FAQ_DATA: [], INVENTARIO: [], MOVIMIENTOS_INVENTARIO: [],
            TAREAS_TECNICAS: [], CALENDAR_EVENTS: [], DOCUMENTOS: [], FINANCIAL_TRANSACTIONS: [],
            BACKUPS_DATA: [], CONTRATOS: [], MAINTENANCE_CAMPAIGNS: [], GARANTIAS: [],
            INTELLIGENT_MODULES: [], INTELLIGENT_SETTINGS_DATA: {}, ROUTES_DATA: [],
            TRAINING_COURSES: [], MY_TASKS_DATA: [], ORDENES_PRODUCCION: [],
            ORDENES_INSTALACION: [], PLANTILLAS_PROCESOS: {}, DYNAMIC_PROCESS_INSTANCES: [],
            ORDENES_MANTENIMIENTO: [], PLANTILLAS_MANTENIMIENTO: [], AUDITORIAS_MANTENIMIENTO: []
        };
    }
    return data;
}
