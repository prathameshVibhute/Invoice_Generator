import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';

type FirebaseEnvironmentVariables = {
  readonly NEXT_PUBLIC_FIREBASE_API_KEY?: string | undefined;
  readonly NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?: string | undefined;
  readonly NEXT_PUBLIC_FIREBASE_PROJECT_ID?: string | undefined;
  readonly NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?: string | undefined;
  readonly NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?: string | undefined;
  readonly NEXT_PUBLIC_FIREBASE_APP_ID?: string | undefined;
};

function readFirebaseConfig(): FirebaseEnvironmentVariables {
  return {
    NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  };
}

type CompleteFirebaseEnvironmentVariables = {
  [Key in keyof FirebaseEnvironmentVariables]-?: string;
};

function assertFirebaseConfig(config: FirebaseEnvironmentVariables): asserts config is CompleteFirebaseEnvironmentVariables {
  const requiredKeys: Array<keyof FirebaseEnvironmentVariables> = [
    'NEXT_PUBLIC_FIREBASE_API_KEY',
    'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
    'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
    'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
    'NEXT_PUBLIC_FIREBASE_APP_ID'
  ];

  const missingKeys = requiredKeys.filter((key) => !config[key]);
  console.log(requiredKeys,missingKeys);
  if (missingKeys.length > 0) {
    throw new Error(`Missing Firebase env vars: ${missingKeys.join(', ')}`);
  }
}

export function getFirebaseApp(): FirebaseApp {
  const config = readFirebaseConfig();
  assertFirebaseConfig(config);

  if (getApps().length > 0) {
    return getApps()[0]!;
  }

  return initializeApp({
    apiKey: config.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: config.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: config.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: config.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: config.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: config.NEXT_PUBLIC_FIREBASE_APP_ID
  });
}
