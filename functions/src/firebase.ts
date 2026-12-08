import * as admin from "firebase-admin";

// initializeApp() is fast (just registers the app object) — safe to call at module load.
// Only the heavy service instances (firestore, auth) are deferred via getDb()/getAuth().
if (!admin.apps.length) {
  admin.initializeApp();
}

let cachedDb: admin.firestore.Firestore | undefined;
let cachedAuth: admin.auth.Auth | undefined;

export function getDb(): admin.firestore.Firestore {
  if (!cachedDb) {
    cachedDb = admin.firestore();
  }
  return cachedDb;
}

export function getAuth(): admin.auth.Auth {
  if (!cachedAuth) {
    cachedAuth = admin.auth();
  }
  return cachedAuth;
}

export { admin };
