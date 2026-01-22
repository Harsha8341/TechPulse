const apiKey = '7e6752adcdfe4f32934f5bc5dfcf27b6';
const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&category=technology&apiKey=${apiKey}`;

let currentView = 'grid';

// Show loading spinner
function showLoading() {
    const loading = document.getElementById('loading');
    const newsContainer = document.getElementById('newsContainer');
    if (loading) loading.style.display = 'flex';
    if (newsContainer) newsContainer.style.display = 'none';
}

// Hide loading spinner
function hideLoading() {
    const loading = document.getElementById('loading');
    const newsContainer = document.getElementById('newsContainer');
    if (loading) loading.style.display = 'none';
    if (newsContainer) newsContainer.style.display = 'grid';
}

async function fetchNews(query = '') {
    showLoading();
    try {
        let url = apiUrl;
        if (query) {
            url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&language=en&apiKey=${apiKey}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        
        if (data.articles && data.articles.length > 0) {
            displayNews(data.articles);
        } else {
            displayNoResults();
        }
    } catch (error) {
        console.error('Error fetching news:', error);
        displayError();
    } finally {
        hideLoading();
    }
}

function displayNews(articles) {
    const newsContainer = document.getElementById('newsContainer');
    newsContainer.innerHTML = '';

    if (!articles || articles.length === 0) {
        displayNoResults();
        return;
    }

    articles.forEach((article) => {
        const { title, description, url, urlToImage, source } = article;
        
        const imageUrl = urlToImage || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80';

        const card = document.createElement('article');
        card.className = 'news-card';

        card.innerHTML = `
            <img src="${imageUrl}" alt="${title}" class="news-image" onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80'">
            <div class="news-content">
                <span class="news-category">Technology</span>
                <h3 class="news-title">
                    <a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>
                </h3>
                <p class="news-description">${description || 'Click to read the full article for more details.'}</p>
                <div class="news-footer">
                    <span class="news-source">${source.name || 'Unknown Source'}</span>
                    <a href="${url}" target="_blank" rel="noopener noreferrer" class="read-more">
                        Read More →
                    </a>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.tagName !== 'A') {
                window.open(url, '_blank', 'noopener,noreferrer');
            }
        });

        newsContainer.appendChild(card);
    });
}

function displayNoResults() {
    const newsContainer = document.getElementById('newsContainer');
    newsContainer.style.display = 'block';
    newsContainer.innerHTML = `
        <div style="text-align: center; padding: 80px 20px; grid-column: 1 / -1;">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" style="margin-bottom: 20px;">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
            </svg>
            <h3 style="font-size: 1.5rem; color: #1a1a1a; margin-bottom: 12px;">No articles found</h3>
            <p style="color: #64748b; font-size: 1rem;">Try adjusting your search or check back later for updates.</p>
        </div>
    `;
}

function displayError() {
    const newsContainer = document.getElementById('newsContainer');
    newsContainer.style.display = 'block';
    newsContainer.innerHTML = `
        <div style="text-align: center; padding: 80px 20px; grid-column: 1 / -1;">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" style="margin-bottom: 20px;">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <h3 style="font-size: 1.5rem; color: #1a1a1a; margin-bottom: 12px;">Oops! Something went wrong</h3>
            <p style="color: #64748b; font-size: 1rem;">Unable to fetch news at the moment. Please try again later.</p>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    fetchNews();

    // Search form handler
    const searchForm = document.getElementById('searchForm');
    searchForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const searchInput = document.getElementById('searchInput').value.trim();
        fetchNews(searchInput);
    });

    // Filter chips handler
    const filterChips = document.querySelectorAll('.filter-chip');
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            
            const category = chip.dataset.category;
            if (category === 'all') {
                fetchNews();
            } else {
                fetchNews(category);
            }
        });
    });

    // View toggle handler
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const newsContainer = document.getElementById('newsContainer');
    
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const view = btn.dataset.view;
            currentView = view;
            
            if (view === 'list') {
                newsContainer.classList.add('list-view');
            } else {
                newsContainer.classList.remove('list-view');
            }
        });
    });
});