import admin from 'firebase-admin';

let initialized = false;

export function getAdmin() {
  if (!initialized) {
    const saJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    const projectId = process.env.FIREBASE_PROJECT_ID;
    if (!saJson || !projectId) throw new Error('Firebase admin env not set');
    const credential = admin.credential.cert(JSON.parse(saJson) as admin.ServiceAccount);
    admin.initializeApp({ credential, projectId });
    initialized = true;
  }
  return admin;
}

export function getDb() {
  return getAdmin().firestore();
}
