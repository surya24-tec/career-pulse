import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { News } from '../../models/models';

@Component({
  selector: 'app-news-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Language Toggle -->
    <div class="lang-toggle-container mb-4">
      <div class="lang-toggle">
        <button class="lang-btn" [class.active]="selectedLanguage === 'english'" (click)="setLanguage('english')">
          <i class="fa fa-globe-americas me-2"></i>English News
        </button>
        <button class="lang-btn" [class.active]="selectedLanguage === 'tamil'" (click)="setLanguage('tamil')">
          <i class="fa fa-language me-2"></i>Tamil News
        </button>
      </div>
    </div>

    <!-- Header + Filters -->
    <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
      <h2>
        <i class="fa fa-newspaper text-primary me-2" style="opacity:.7"></i>
        {{ selectedLanguage === 'tamil' ? 'தினசரி செய்திகள்' : 'Daily News' }}
      </h2>
      <div class="d-flex gap-2 flex-wrap">
        <select class="form-select w-auto shadow-sm" style="border-radius: 12px; height: 44px; font-weight: 600; font-size: 1.02rem; border: 1px solid #e2e8f0; min-width: 180px;" [(ngModel)]="selectedCategory" (change)="loadNews()">
          <option value="">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Business">Business</option>
          <option value="Politics">Politics</option>
          <option value="Sports">Sports</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Education">Education</option>
        </select>
        <div class="d-flex gap-2" style="max-width:280px">
          <input type="text" class="form-control shadow-sm" placeholder="Search news..." [(ngModel)]="searchQuery" (keyup.enter)="search()" style="border-radius: 12px; height: 44px; border: 1px solid #e2e8f0;">
          <button class="btn btn-primary shadow-sm" (click)="search()" style="border-radius: 12px; height: 44px; padding: 0 16px;"><i class="fa fa-search"></i></button>
        </div>
      </div>
    </div>

    <!-- Error Fallback -->
    <div class="alert alert-danger" *ngIf="errorMessage">
      <i class="fa fa-exclamation-triangle me-2"></i>{{ errorMessage }}
    </div>

    <!-- News Grid -->
    <div class="row" *ngIf="!errorMessage">
      <div class="col-md-4 mb-4" *ngFor="let item of news; let i = index">
        <div class="card h-100 news-card" [style.animation-delay]="i*0.08 + 's'">
          <div class="card-img-wrapper" *ngIf="item.imageUrl">
            <img [src]="item.imageUrl" class="card-img-top" alt="News" style="height:200px;object-fit:cover;">
            <span class="category-badge">{{ item.category }}</span>
          </div>
          <div class="card-body d-flex flex-column">
            <div class="d-flex align-items-center gap-2 mb-2" *ngIf="!item.imageUrl">
              <span class="badge bg-primary">{{ item.category }}</span>
            </div>
            <div class="d-flex align-items-center gap-2 mb-2">
              <small class="text-muted"><i class="fa fa-globe"></i> {{ item.source }}</small>
              <small class="lang-badge" [class.tamil]="item.language === 'tamil'">
                {{ item.language === 'tamil' ? 'தமிழ்' : 'EN' }}
              </small>
            </div>
            <h5 class="card-title fw-bold" style="font-size:1.05rem;line-height:1.4;">{{ item.title }}</h5>
            <p class="card-text text-muted small mt-1"><i class="fa fa-clock me-1"></i>{{ item.publishedDate | date:'medium' }}</p>
            <p class="card-text" style="display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:.9rem;color:#555;">
              {{ item.description }}
            </p>
          </div>
          <div class="card-footer bg-white border-0 pt-0 pb-3 px-3">
            <button class="btn btn-sm btn-outline-primary w-100 fw-bold" (click)="openDetail(item)">
              {{ selectedLanguage === 'tamil' ? 'மேலும் படிக்க' : 'Read More' }} <i class="fa fa-arrow-right ms-1"></i>
            </button>
          </div>
        </div>
      </div>
      <div class="col-12" *ngIf="news.length === 0 && !errorMessage">
        <div class="alert alert-info shadow-sm">
          <i class="fa fa-info-circle me-2"></i>
          {{ selectedLanguage === 'tamil' ? 'செய்தி கட்டுரைகள் எதுவும் இல்லை.' : 'No news articles found.' }}
        </div>
      </div>
    </div>

    <!-- Detail Modal -->
    <div class="modal-overlay" *ngIf="selectedNews" (click)="selectedNews = null">
      <div class="modal-dialog modal-lg" (click)="$event.stopPropagation()">
        <div class="modal-content border-0 shadow-lg">
          <div class="modal-header border-bottom-0 pb-0">
            <h4 class="modal-title fw-bold pe-4">{{ selectedNews.title }}</h4>
            <button type="button" class="btn-close" (click)="selectedNews = null"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3 d-flex align-items-center gap-2 flex-wrap">
              <span class="badge bg-primary">{{ selectedNews.category }}</span>
              <span class="text-muted"><i class="fa fa-clock me-1"></i>{{ selectedNews.publishedDate | date:'medium' }}</span>
              <span class="text-primary fw-bold ms-auto"><i class="fa fa-globe me-1"></i>{{ selectedNews.source }}</span>
            </div>
            <img *ngIf="selectedNews.imageUrl" [src]="selectedNews.imageUrl" class="img-fluid mb-4 rounded w-100 shadow-sm"
                 style="max-height:400px;object-fit:cover;">
            <p style="white-space:pre-wrap;font-size:1.05rem;line-height:1.7;color:#333;">{{ selectedNews.description }}</p>
            <a *ngIf="selectedNews.newsUrl" [href]="selectedNews.newsUrl" target="_blank" class="btn btn-primary fw-bold mt-3">
              Read Full Article <i class="fa fa-external-link-alt ms-1"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .lang-toggle-container { display: flex; justify-content: center; }
    .lang-toggle {
      display: inline-flex; background: #f1f5f9; border-radius: 14px; padding: 4px; gap: 4px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .lang-btn {
      border: none; background: transparent; padding: 10px 24px; border-radius: 11px;
      font-weight: 600; font-size: .95rem; cursor: pointer; color: #64748b;
      transition: all .3s ease;
    }
    .lang-btn.active {
      background: linear-gradient(135deg, #667eea, #764ba2); color: #fff;
      box-shadow: 0 4px 12px rgba(102,126,234,.35);
    }
    .lang-btn:hover:not(.active) { color: #667eea; background: #e2e8f0; }

    .news-card { animation: fadeInUp .5s ease-out both; }
    .card-img-wrapper { position: relative; overflow: hidden; }
    .category-badge {
      position: absolute; top: 12px; left: 12px;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: #fff; padding: 4px 12px; border-radius: 8px; font-size: .8rem; font-weight: 600;
    }
    .lang-badge {
      background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 6px;
      font-size: .75rem; font-weight: 700;
    }
    .lang-badge.tamil { background: #fef3c7; color: #92400e; }

    .modal-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,.5);
      display: flex; align-items: center; justify-content: center;
      z-index: 1050; padding: 20px;
    }
    @keyframes fadeInUp {
      from { opacity:0; transform: translateY(20px); }
      to { opacity:1; transform: translateY(0); }
    }
  `]
})
export class NewsListComponent implements OnInit {
  news: News[] = [];
  selectedLanguage = 'english';
  selectedCategory = '';
  searchQuery = '';
  selectedNews: News | null = null;
  errorMessage = '';

  constructor(private dataService: DataService) {}

  ngOnInit() { this.loadNews(); }

  setLanguage(lang: string) {
    this.selectedLanguage = lang;
    this.searchQuery = '';
    this.loadNews();
  }

  loadNews() {
    this.errorMessage = '';
    const cat = this.selectedCategory || undefined;
    this.dataService.getNews(this.selectedLanguage, cat).subscribe({
      next: res => this.news = res || [],
      error: () => this.errorMessage = 'Failed to load news. Please try again later.'
    });
  }

  search() {
    if (this.searchQuery.trim()) {
      this.errorMessage = '';
      this.dataService.searchNews(this.searchQuery).subscribe({
        next: res => this.news = (res || []).filter(n => n.language === this.selectedLanguage),
        error: () => this.errorMessage = 'Search failed.'
      });
    } else {
      this.loadNews();
    }
  }

  openDetail(item: News) { this.selectedNews = item; }
}
