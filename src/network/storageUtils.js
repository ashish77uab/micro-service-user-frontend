import CryptoJS from 'crypto-js';
import { LANGUAGE, TOKEN } from '../constants';

const FE_ENCRYPTION_KEY =
	import.meta.env.VITE_APP_FE_ENCRYPTION_KEY || 'abcdef';

export const encryptCredentials = (data) => {
	if (!data) return '';
	return CryptoJS.AES.encrypt(data, FE_ENCRYPTION_KEY).toString();
};

export const decryptCredentials = (data) => {
	if (!data) return '';
	return CryptoJS.AES.decrypt(data, FE_ENCRYPTION_KEY).toString(
		CryptoJS.enc.Utf8
	);
};

export const setLoginToken = (token) =>
	localStorage.setItem(TOKEN, encryptCredentials(token));

export const getItem = (key) => localStorage.getItem(key);

export const setItem = (key, value) => localStorage.setItem(key, value);

export const removeItem = (key) => localStorage.removeItem(key);

export const getLocalLanguage = () => getItem(LANGUAGE);

export const getAccessToken = () => {
	if (localStorage.getItem(TOKEN))
		return decryptCredentials(localStorage.getItem(TOKEN));
	return '';
};

export const removeLoginToken = () => {
	removeItem(TOKEN);
};

export const setLocalLanguage = (lang) => {
	setItem(LANGUAGE, lang);
};

