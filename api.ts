import axios from 'axios';

const api = axios.create({
  baseURL: 'https://newsapi.org/v2',
  headers: {
    // Masukkan langsung KEY kamu di sini (Tujuannya buat ngetes)
    'X-Api-Key': '89fe28fbbce547ee8c8d88abfacfaebf', 
  },
});

export default api;