import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-smart-roadmap',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container py-5">
      <!-- Search/Header Header -->
      <div class="text-center mb-5 pb-3">
        <span class="badge bg-purple-soft text-gradient mb-2 px-3 py-2 rounded-pill fw-bold">AI POWERED</span>
        <h1 class="fw-bold display-5 mb-2"><span class="text-gradient">Smart Skill Roadmap</span></h1>
        <p class="text-secondary mx-auto" style="max-width: 500px">Design your full node-by-node learning path safely generated customized via AI benchmarks structure accurately.</p>
        
        <div class="d-flex justify-content-center gap-2 mt-4 mx-auto search-container p-2 shadow-lg" style="max-width:550px">
          <input type="text" class="form-control form-control-lg border-0 bg-transparent shadow-none" [(ngModel)]="searchQuery" placeholder="e.g., Java Developer, Data Scientist..." (keyup.enter)="generate()">
          <button class="btn btn-primary btn-lg rounded-3 px-4 fw-bold" (click)="generate()" [disabled]="loading">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-1"></span>
            {{ loading ? 'Mapping...' : 'Generate' }}
          </button>
        </div>
      </div>

      <!-- Loading Placeholder -->
      <div class="text-center py-5" *ngIf="loading">
        <div class="spinner-grow text-gradient" style="width: 3rem; height: 3rem;" role="status"></div>
        <p class="mt-3 fs-5 fw-bold text-gradient">Building Path for <span class="text-gradient">{{ searchQuery }}</span>...</p>
        <p class="text-muted small">Gathering accurate references and node sequences...</p>
      </div>

      <!-- Professional Timeline Roadmap -->
      <div class="roadmap-wrapper" *ngIf="roadmapData.length > 0 && !loading">
        <div class="timeline-line"></div>
        
        <div class="timeline-stage" *ngFor="let stage of roadmapData; let i = index">
          <div class="stage-icon"></div>
          <div class="stage-title">Stage {{ i + 1 }}: {{ stage.stage }}</div>
          
          <div class="topics-container">
            <div class="topic-node" *ngFor="let topic of stage.topics">
              <div class="topic-dot"></div>
              <div class="topic-card position-relative">
                <div class="card-body">
                  <div class="d-flex align-items-center mb-2">
                    <div class="topic-number me-2">{{ stage.topics.indexOf(topic) + 1 }}</div>
                    <h5 class="fw-bold text-gradient mb-0">{{ topic.title }}</h5>
                  </div>
                  <p class="text-secondary small mb-3 lh-base">{{ topic.description }}</p>
                  
                  <div class="d-flex gap-2">
                    <a *ngIf="topic.docLink" [href]="topic.docLink" target="_blank" class="btn btn btn-action docs">
                      <i class="fa fa-book me-1"></i>Documentation
                    </a>
                    <a *ngIf="topic.ytSearch" [href]="'https://www.youtube.com/results?search_query=%40curiousfreaks_+' + encode(topic.ytSearch)" target="_blank" class="btn btn btn-action watch">
                      <i class="fa fa-play me-1"></i>Videos
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div class="text-center py-4" *ngIf="!loading && roadmapData.length === 0">
        <div class="empty-glass shadow p-4 mx-auto" style="max-width: 400px; border-radius: 16px;">
          <i class="fa fa-lightbulb text-gradient fs-2 mb-2"></i>
          <p class="text-secondary mb-0 fw-500">Search "Java Backend" or similar and tap Generate to review live structured setups anchoring properly.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .text-gradient { background: linear-gradient(135deg, #4f46e5, #9333ea); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .bg-purple-soft { background: #f3e8ff; }
    .text-gradient { color: #8b5cf6; }
    
    .search-container { background: #ffffff; border-radius: 16px; border: 1px solid #f1f5f9; }
    .search-container input::placeholder { color: #94a3b8; font-size: 1.05rem; }

    /* Timeline Design */
    .roadmap-wrapper { position: relative; padding: 20px 0 20px 60px; }
    .timeline-line { position: absolute; left: 24px; top: 30px; bottom: 30px; width: 4px; background: linear-gradient(180deg, #4f46e5, #c084fc); border-radius: 2px; }
    .timeline-stage { margin-bottom: 50px; position: relative; }
    
    .stage-icon { position: absolute; left: -43px; top: -3px; width: 22px; height: 22px; border-radius: 50%; background: #4f46e5; border: 4px solid #fff; box-shadow: 0 0 0 4px #e0e7ff; z-index: 2; }
    .stage-title { font-size: 1.2rem; font-weight: 800; color: #1e1b4b; margin-bottom: 24px; text-transform: uppercase; letter-spacing: 0.8px; }

    /* Topic Nodes */
    .topics-container { display: flex; flex-direction: column; gap: 20px; }
    .topic-node { position: relative; }
    .topic-dot { position: absolute; left: -39px; top: 22px; width: 14px; height: 14px; border-radius: 50%; background: #a855f7; border: 3px solid #fff; z-index: 2; }
    
    .topic-card { background: #ffffff; border-radius: 16px; border: 1px solid #f1f5f9; padding: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.02); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
    .topic-card:hover { transform: translateX(8px); box-shadow: 0 16px 25px rgba(79,70,229,0.06); border-color: #c084fc; }

    .topic-number { width: 24px; height: 24px; border-radius: 6px; background: #e0e7ff; color: #4f46e5; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.75rem; }

    .btn-action { border-radius: 10px; font-weight: 600; padding: 8px 14px; font-size: 0.8rem; border: none; transition: background 0.2s; }
    .btn-action.docs { background: #e0e7ff; color: #4f46e5; }
    .btn-action.watch { background: #fee2e2; color: #dc2626; }
    .btn-action:hover { opacity: 0.9; }

    .empty-glass { background: #ffffff; border: 1px solid #f1f5f9; }
  `]
})
export class SmartRoadmapComponent {
  searchQuery = '';
  loading = false;
  roadmapData: any[] = [];

  constructor(private dataService: DataService) {}

  generate() {
    if (!this.searchQuery.trim()) return;
    this.loading = true;
    this.dataService.getRoadmap(this.searchQuery).subscribe({
      next: (res: any) => {
        this.roadmapData = Array.isArray(res) ? res : [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Failed to generate roadmap. Verify configuration setup.');
      }
    });
  }

  encode(str: string): string {
    return encodeURIComponent(str);
  }
}
