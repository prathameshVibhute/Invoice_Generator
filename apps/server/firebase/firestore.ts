import { getFirestore, type FirestoreDataConverter } from 'firebase/firestore';

import { getFirebaseApp } from './config';

export function getFirebaseFirestore() {
  return getFirestore(getFirebaseApp());
}

export function createFirestoreConverter<T extends Record<string, unknown>>(): FirestoreDataConverter<T> {
  return {
    toFirestore: (value) => value,
    fromFirestore: (snapshot) => snapshot.data() as T
  };
}
