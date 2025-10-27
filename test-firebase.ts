// test-firebase.ts
import admin from 'firebase-admin';

// --- IMPORTANTE ---
// 1. Descarga tu clave de cuenta de servicio desde la Consola de Firebase
//    (Configuración del proyecto > Cuentas de servicio > Generar nueva clave privada)
// 2. Guarda el archivo JSON en la raíz de tu proyecto con el nombre:
//    serviceAccountKey.json
// 3. ¡ASEGÚRATE de que este archivo NUNCA se suba a tu repositorio (ya está en .gitignore)!
const serviceAccount = require('./serviceAccountKey.json');

// Inicializa el Admin SDK de Firebase
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

async function testConnection() {
  console.log('Intentando conectar con Firestore...');
  
  try {
    const usersRef = db.collection('USUARIOS');
    const snapshot = await usersRef.get();
    
    if (snapshot.empty) {
      console.log('✅ Conexión exitosa, pero no se encontraron usuarios.');
      console.log('Esto es normal si la base de datos está vacía.');
      return;
    }
    
    console.log(`✅ ¡Conexión exitosa! Se encontraron ${snapshot.size} usuarios.`);
    snapshot.forEach(doc => {
      console.log(`   => Usuario ID: ${doc.id}, Nombre: ${doc.data().nombre}`);
    });

  } catch (error) {
    console.error('❌ Error al conectar con Firestore:', error);
    console.log('\n--- Solución de problemas ---');
    console.log('1. ¿El archivo serviceAccountKey.json existe y está en la raíz del proyecto?');
    console.log('2. ¿Has habilitado Firestore en tu proyecto de Firebase?');
    console.log('3. ¿Las reglas de seguridad permiten la lectura desde el servidor (Admin SDK)?');
  }
}

testConnection();
