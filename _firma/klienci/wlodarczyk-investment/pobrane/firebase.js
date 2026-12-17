import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
} from 'firebase/firestore/lite';
import { getStorage } from 'firebase/storage';

// Firebase Web App config from Firebase console.
const firebaseConfig = {
  apiKey: 'AIzaSyBMTgEOhU3aUgsR4cGO6lxkHMfXrtRuY_I',
  authDomain: 'wlodarczyk-investement.firebaseapp.com',
  projectId: 'wlodarczyk-investement',
  storageBucket: 'wlodarczyk-investement.firebasestorage.app',
  messagingSenderId: '593690998134',
  appId: '1:593690998134:web:88ae974d26b65a56ed7657',
  measurementId: 'G-D81KSPFQCV',
};

const firebaseApp = initializeApp(firebaseConfig);
const firestoreDb = getFirestore(firebaseApp);
const firebaseAuth = getAuth(firebaseApp);
const firebaseStorage = getStorage(firebaseApp);
const ADMIN_ACCESS_COLLECTION = 'admin_access';

const authzState = {
  uid: null,
  authorized: false,
};

async function isAuthorizedAdminUser(user) {
  if (!user) return false;

  const providerIds = (user.providerData || []).map((p) => p.providerId);
  const hasGoogleProvider = providerIds.includes('google.com');
  if (!hasGoogleProvider || !user.emailVerified) {
    return false;
  }

  const uid = String(user.uid || '').trim();

  try {
    const accessDoc = await getDoc(doc(firestoreDb, ADMIN_ACCESS_COLLECTION, uid));
    if (!accessDoc.exists()) return false;
    const data = accessDoc.data() || {};
    return data.enabled === true;
  } catch {
    return false;
  }
}

async function signInAdminWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(firebaseAuth, provider);
  const authorized = await isAuthorizedAdminUser(result.user);

  authzState.uid = result.user?.uid || null;
  authzState.authorized = authorized;

  if (!authorized) {
    const email = String(result.user?.email || '').trim() || '(brak email)';
    const uid = String(result.user?.uid || '').trim() || '(brak uid)';
    await signOut(firebaseAuth);
    throw new Error(
      `To konto Google nie ma uprawnień admina. Dodaj dokument ${ADMIN_ACCESS_COLLECTION}/${uid} z polem enabled=true (email: ${email}).`
    );
  }

  return result.user;
}

async function signOutAdmin() {
  await signOut(firebaseAuth);
}

function observeAdminAuthState(callback) {
  return onAuthStateChanged(firebaseAuth, async (user) => {
    const authorized = await isAuthorizedAdminUser(user);
    authzState.uid = user?.uid || null;
    authzState.authorized = authorized;

    callback({
      user,
      authorized,
    });
  });
}

function getAdminAccessStatus() {
  return {
    uid: authzState.uid,
    authorized: authzState.authorized,
  };
}

export {
  firebaseApp,
  firebaseAuth,
  firestoreDb,
  firebaseStorage,
  firebaseConfig,
  ADMIN_ACCESS_COLLECTION,
  getAdminAccessStatus,
  signInAdminWithGoogle,
  signOutAdmin,
  observeAdminAuthState,
};