import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

let tokenWeb = null;

export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;

  if (Platform.OS === 'web') {
    tokenWeb = token;
  } else {
    await SecureStore.setItemAsync('token', token);
  }

  return token;
}

export async function obterToken() {
  if (Platform.OS === 'web') {
    return tokenWeb;
  }

  return SecureStore.getItemAsync('token');
}