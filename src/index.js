import './style.css';
import { NewsWidget } from './NewsWidget';

// Замените на URL вашего сервера на Render после деплоя
const API_URL = 'https://ahj-loading-server.onrender.com/api/news';

const content = document.getElementById('content');
const refreshBtn = document.getElementById('refreshBtn');

new NewsWidget(content, refreshBtn, API_URL);

// Регистрация ServiceWorker (Workbox генерирует service-worker.js при сборке)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then((reg) => console.log('SW registered:', reg.scope))
      .catch((err) => console.log('SW registration failed:', err));
  });
}
