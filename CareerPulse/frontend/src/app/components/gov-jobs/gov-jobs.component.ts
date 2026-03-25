import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { GovJob } from '../../models/models';

@Component({
  selector: 'app-gov-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2><i class="fa fa-landmark text-primary me-2" style="opacity:.7"></i>Government Jobs</h2>
    </div>

    <!-- Filters -->
    <div class="filter-bar mb-4">
      <div class="filter-bar-inner">
        <div class="filter-group">
          <label><i class="fa fa-graduation-cap me-1"></i>Qualification</label>
          <select class="form-select" [(ngModel)]="filterQualification" (change)="applyFilters()">
            <option value="">All Qualifications</option>
            <option value="10th">10th</option>
            <option value="12th">12th</option>
            <option value="Diploma">Diploma</option>
            <option value="Degree">Degree</option>
            <option value="Engineering">Engineering</option>
          </select>
        </div>
        <div class="filter-group">
          <label><i class="fa fa-map me-1"></i>State</label>
          <select class="form-select" [(ngModel)]="filterState" (change)="applyFilters()">
            <option value="">All States</option>
            <option value="All India">All India</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Telangana">Telangana</option>
          </select>
        </div>
        
        <div class="filter-group">
          <button class="btn btn-outline-secondary w-100" (click)="clearFilters()" style="margin-top:22px">
            <i class="fa fa-times me-1"></i>Clear
          </button>
        </div>
      </div>
    </div>

    <!-- Results Info -->
    <div class="d-flex align-items-center mb-3">
      <span class="badge bg-success me-2">{{ jobs.length }}</span>
      <span class="text-muted fw-500">government jobs found</span>
    
      <div class="d-flex gap-2 ms-auto" style="max-width:280px">
        <input type="text" class="form-control shadow-sm" placeholder="Quick search..." [(ngModel)]="searchQuery" (keyup.enter)="search()" style="border-radius: 12px; height: 44px; border: 1px solid #e2e8f0;">
        <button class="btn btn-success shadow-sm" (click)="search()" style="border-radius: 12px; height: 44px; padding: 0 16px;"><i class="fa fa-search"></i></button>
      </div>
    </div>

    <!-- Error Fallback -->
    <div class="alert alert-danger" *ngIf="errorMessage"><i class="fa fa-exclamation-triangle me-2"></i>{{ errorMessage }}</div>

    <!-- Job Cards -->
    <div class="row" *ngIf="!errorMessage">
      <div class="col-md-6 mb-4" *ngFor="let job of jobs; let i = index">
        <div class="card h-100 border-0 border-start border-4 border-dark" [style.animation-delay]="i*0.06+'s'" style="animation:fadeInUp .5s ease-out both">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title text-primary fw-bold mb-1">{{ job.jobTitle }}</h5>
            <h6 class="card-subtitle mb-3 text-secondary fw-bold">
              <i class="fa fa-building text-primary me-2"></i>{{ job.organization }}
            </h6>

            <div class="info-grid mt-3">
              <div class="info-item">
                <div class="info-label"><i class="fa fa-graduation-cap text-warning me-1"></i>Qualification</div>
                <div class="info-value">{{ job.qualification }}</div>
              </div>
              <div class="info-item">
                <div class="info-label"><i class="fa fa-map-marker-alt text-primary me-1"></i>Location</div>
                <div class="info-value">{{ job.location }}</div>
              </div>
              <div class="info-item">
                <div class="info-label"><i class="fa fa-hourglass-end text-primary me-1"></i>Last Date</div>
                <div class="info-value text-primary fw-bold">{{ job.lastDate }}</div>
              </div>
              <div class="info-item">
                <div class="info-label"><i class="fa fa-calendar-check text-primary me-1"></i>Posted</div>
                <div class="info-value">{{ job.postedDate | date:'shortDate' }}</div>
              </div>
            </div>

            <button (click)="apply(job.applyLink)" class="btn btn-success w-100 mt-auto fw-bold shadow-sm">
              Apply Online <i class="fa fa-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </div>
      <div class="col-12" *ngIf="jobs.length === 0">
        <div class="alert alert-info shadow-sm"><i class="fa fa-info-circle me-2"></i>No government jobs found matching your filters.</div>
      </div>
    </div>
  `,
  styles: [`
    .filter-bar {
      background: #fff; border-radius: 16px; padding: 20px 24px;
      box-shadow: 0 4px 15px rgba(0,0,0,.08); border: 1px solid #e2e8f0;
    }
    .filter-bar-inner { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .filter-group label { font-size: .82rem; font-weight: 700; color: #64748b; margin-bottom: 6px; display: block; text-transform: uppercase; letter-spacing: .5px; }
    .info-grid { display: grid; grid-template-columns: 1fr; gap: 12px; background: #f8fafc; padding: 16px; border-radius: 12px; border: 1px solid #e2e8f0; }
    .info-label { font-size: .78rem; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: .3px; margin-bottom: 2px; }
    .info-value { font-size: .95rem; font-weight: 600; color: #334155; }
    @media (max-width: 768px) {
      .filter-bar-inner { grid-template-columns: 1fr 1fr; }
    }
  `]
})
export class GovJobsComponent implements OnInit {
  jobs: GovJob[] = [];
  filterQualification = '';
  filterState = '';
  searchQuery = '';
  errorMessage = '';

  constructor(private dataService: DataService, private authService: AuthService, private router: Router) {}

  ngOnInit() { this.loadJobs(); }

  apply(link: string) {
    if (this.authService.isLoggedIn()) {
      window.open(link, '_blank');
    } else {
      this.router.navigate(['/login'], { queryParams: { returnUrl: link } });
    }
  }

  loadJobs() {
    this.errorMessage = '';
    this.dataService.getGovJobs().subscribe({
      next: res => this.jobs = res || [],
      error: () => this.errorMessage = 'Failed to fetch government jobs.'
    });
  }

  applyFilters() {
    this.errorMessage = '';
    this.dataService.getGovJobs(
      this.filterQualification || undefined,
      this.filterState || undefined
    ).subscribe({
      next: res => this.jobs = res || [],
      error: () => this.errorMessage = 'Filter failed.'
    });
  }

  clearFilters() {
    this.filterQualification = '';
    this.filterState = '';
    this.searchQuery = '';
    this.loadJobs();
  }

  search() {
    this.errorMessage = '';
    if (this.searchQuery.trim()) {
      this.dataService.searchGovJobs(this.searchQuery).subscribe({
        next: res => this.jobs = res || [],
        error: () => this.errorMessage = 'Search failed.'
      });
    } else {
      this.applyFilters();
    }
  }
}
