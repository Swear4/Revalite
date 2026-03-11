export const clearCache = () => {
  // Effacer localStorage (à l'exception du token)
  const token = localStorage.getItem('token');
  localStorage.clear();
  if (token) {
    localStorage.setItem('token', token);
  }
  
  // Effacer sessionStorage
  sessionStorage.clear();
  
  // Si le navigateur supporte l'API Cache
  if ('caches' in window) {
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        return caches.delete(key);
      }));
    });
  }
};