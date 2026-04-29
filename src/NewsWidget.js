export class NewsWidget {
  constructor(container, refreshBtn, apiUrl) {
    this.container = container;
    this.refreshBtn = refreshBtn;
    this.apiUrl = apiUrl;

    this.refreshBtn.addEventListener('click', () => this.load());
    this.load();
  }

  load() {
    this.showSkeleton();
    fetch(this.apiUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((news) => this.showNews(news))
      .catch(() => this.showError());
  }

  showSkeleton() {
    this.container.innerHTML = Array.from({ length: 3 }, () => `
      <div class="skeleton-item">
        <div class="skeleton-img"></div>
        <div class="skeleton-lines">
          <div class="skeleton-line short"></div>
          <div class="skeleton-line long"></div>
          <div class="skeleton-line medium"></div>
        </div>
      </div>
    `).join('');
  }

  showNews(news) {
    this.container.innerHTML = news.map((item) => `
      <div class="news-item">
        <img class="news-img" src="${item.image}" alt="${item.title}" />
        <div class="news-text">
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>
      </div>
    `).join('');
  }

  showError() {
    this.container.innerHTML = `
      <div class="error-state">
        <p>Не удалось загрузить данные<br>Проверьте подключение<br>и обновите страницу</p>
      </div>
    `;
  }
}
