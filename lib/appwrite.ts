import { Client, Account, Avatars, Databases } from 'react-native-appwrite';

export const client = new Client()
  .setProject('68bb37870033291f9205')
  .setPlatform('pro.austincook.shelfie')
  .setEndpoint('https://sfo.cloud.appwrite.io/v1'); // for realtime database

// this is able to save sessions in persistent storage
export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);
