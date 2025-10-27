'use server';

import { redirect } from 'next/navigation';
import { auth as adminAuth, db } from '@/lib/firebase-admin';
import { collection, doc, setDoc, getDocs, query, limit } from 'firebase/firestore';

export async function signOutAction() {
  // Aquí se invalidaría la sesión en el lado del servidor.
  // Por ahora, simulamos redirigiendo, pero la lógica real se manejaría 
  // con cookies de sesión y `admin.auth().revokeRefreshTokens(uid)`.
  console.log('Simulating server-side sign out...');
  redirect('/');
}

export async function signUpAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const adminName = formData.get('adminName') as string;
  // Para una verdadera multi-tenancy, este ID sería generado dinámicamente
  // al registrar una nueva empresa. Para la demo, lo mantenemos fijo.
  const empresaId = 'empresa-1'; 

  try {
    // Verificar si es el primer usuario de la empresa
    const usersRef = collection(db, 'USUARIOS');
    const q = query(usersRef, where('empresaId', '==', empresaId), limit(1));
    const existingUsers = await getDocs(q);
    const isFirstUserInCompany = existingUsers.empty;

    // 1. Crear el usuario en Firebase Authentication.
    const userRecord = await adminAuth.createUser({
      email: email,
      password: password,
      displayName: adminName,
    });
    
    // 2. Crear el documento de usuario en Firestore.
    // Si es el primer usuario, se aprueba como super_admin. Si no, queda pendiente.
    await setDoc(doc(db, 'USUARIOS', userRecord.uid), {
      id: userRecord.uid,
      nombre: adminName,
      correo: email,
      empresaId: empresaId,
      rol: isFirstUserInCompany ? 'super_admin' : 'no_asignado',
      aprobado: isFirstUserInCompany,
      ...(isFirstUserInCompany && { zonaTrabajoId: 'zona-norte' }) // Asignar zona por defecto al primer admin
    });
    
    // Asignar claims personalizados para un control de acceso más granular (opcional pero recomendado)
    if(isFirstUserInCompany) {
      await adminAuth.setCustomUserClaims(userRecord.uid, { rol: 'super_admin', empresaId: empresaId });
    } else {
      await adminAuth.setCustomUserClaims(userRecord.uid, { rol: 'no_asignado', empresaId: empresaId });
    }

    return { success: true };
  } catch (error: any) {
    console.error('Error durante el registro:', error);
    let friendlyMessage = 'No se pudo completar el registro. Inténtalo de nuevo más tarde.';
    if (error.code === 'auth/email-already-exists') {
      friendlyMessage = 'El correo electrónico ya está en uso. Por favor, utiliza otro.';
    } else if (error.code === 'auth/invalid-password') {
       friendlyMessage = 'La contraseña debe tener al menos 6 caracteres.';
    }
    return { error: friendlyMessage };
  }
}
