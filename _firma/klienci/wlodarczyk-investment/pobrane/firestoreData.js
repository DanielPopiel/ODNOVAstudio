import {
    collection,
    deleteDoc,
    doc,
    getDocs,
    serverTimestamp,
    setDoc,
} from 'firebase/firestore/lite';
import { firebaseAuth, firestoreDb, getAdminAccessStatus } from './firebase.js';

const OFFERS_COLLECTION = 'offers';
const AGENTS_COLLECTION = 'agents';

function assertAdminWriteAccess() {
    const hasUser = Boolean(firebaseAuth.currentUser);
    const { authorized } = getAdminAccessStatus();
    if (!hasUser || !authorized) {
        throw new Error('Brak uprawnień admina do zapisu w Firebase.');
    }
}

function compactObject(input) {
    return Object.fromEntries(
        Object.entries(input).filter(([, value]) => value !== undefined),
    );
}

function offerDocId(id) {
    return String(id || '').trim();
}

function agentDocId(name) {
    return encodeURIComponent(String(name || '').trim().toLowerCase());
}

async function readCollectionDocs(collectionName) {
    const colRef = collection(firestoreDb, collectionName);
    return getDocs(colRef);
}

function mapOfferDocs(snapshot) {
    return snapshot.docs.map((snap) => {
        const data = snap.data() || {};
        return {
            ...data,
            id: data.id || snap.id,
        };
    });
}

function mapAgentDocs(snapshot) {
    return snapshot.docs.map((snap) => {
        const data = snap.data() || {};
        return {
            ...data,
            name: data.name || decodeURIComponent(snap.id),
        };
    });
}

export async function listOffers() {
    const snapshot = await readCollectionDocs(OFFERS_COLLECTION);

    return mapOfferDocs(snapshot);
}

export async function listAgents() {
    const snapshot = await readCollectionDocs(AGENTS_COLLECTION);

    return mapAgentDocs(snapshot);
}

export async function upsertOffer(offer, previousId) {
    assertAdminWriteAccess();

    const nextId = offerDocId(offer?.id);
    if (!nextId) {
        throw new Error('Offer ID is required.');
    }

    const prevId = offerDocId(previousId);
    if (prevId && prevId !== nextId) {
        await deleteDoc(doc(firestoreDb, OFFERS_COLLECTION, prevId));
    }

    await setDoc(
        doc(firestoreDb, OFFERS_COLLECTION, nextId),
        {
            ...compactObject(offer),
            id: nextId,
            updatedAt: serverTimestamp(),
            createdAt: serverTimestamp(),
        },
        { merge: true },
    );
}

export async function deleteOffer(id) {
    assertAdminWriteAccess();

    const docId = offerDocId(id);
    if (!docId) return;
    await deleteDoc(doc(firestoreDb, OFFERS_COLLECTION, docId));
}

export async function upsertAgent(agent, previousName) {
    assertAdminWriteAccess();

    const nextName = String(agent?.name || '').trim();
    if (!nextName) {
        throw new Error('Agent name is required.');
    }

    const nextId = agentDocId(nextName);
    const prevId = previousName ? agentDocId(previousName) : '';

    if (prevId && prevId !== nextId) {
        await deleteDoc(doc(firestoreDb, AGENTS_COLLECTION, prevId));
    }

    await setDoc(
        doc(firestoreDb, AGENTS_COLLECTION, nextId),
        {
            ...compactObject(agent),
            name: nextName,
            updatedAt: serverTimestamp(),
            createdAt: serverTimestamp(),
        },
        { merge: true },
    );
}

export async function deleteAgent(name) {
    assertAdminWriteAccess();

    const docId = agentDocId(name);
    if (!docId) return;
    await deleteDoc(doc(firestoreDb, AGENTS_COLLECTION, docId));
}
