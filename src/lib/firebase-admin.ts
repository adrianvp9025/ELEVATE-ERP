import admin from 'firebase-admin';

// Esta configuración es para simulación y desarrollo local.
// En un entorno de producción (ej. Cloud Functions), el SDK se inicializa automáticamente.
// Para desarrollo local, necesitarías configurar las credenciales de tu cuenta de servicio.
if (!admin.apps.length) {
  try {
    // En un entorno real, descomentarías y usarías las credenciales:
    // const serviceAccount = require("../path/to/your/serviceAccountKey.json");
    // admin.initializeApp({
    //   credential: admin.credential.cert(serviceAccount)
    // });
    
    // Para esta simulación, no se proporcionan credenciales para evitar errores
    // ya que no estamos conectados a una base de datos real.
    admin.initializeApp();
  } catch (error: any) {
    console.error('Firebase admin initialization error', error.stack);
  }
}

export const db = admin.firestore();
export const auth = admin.auth();
