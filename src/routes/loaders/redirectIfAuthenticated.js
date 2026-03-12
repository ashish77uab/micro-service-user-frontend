import { redirect } from 'react-router-dom';
import { getAccessToken } from '../../network/storageUtils';

export async function redirectIfAuthenticated() {
  const isAuthenticated = !!getAccessToken();

  if (isAuthenticated) {
    return redirect('/');
  }

  return null;
}
