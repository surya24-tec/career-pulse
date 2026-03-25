import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ItJob } from '../../models/models';

@Component({
  selector: 'app-it-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2><i class="fa fa-laptop-code text-primary me-2" style="opacity:.7"></i>IT Job Openings</h2>
    </div>

    <!-- Advanced Filters -->
    <div class="filter-bar mb-4">
      <div class="filter-bar-inner">
        <div class="filter-group">
          <label><i class="fa fa-user-tie me-1"></i>Role</label>
          <select class="form-select" [(ngModel)]="filterRole" (change)="applyFilters()">
            <option value="">All Roles</option>
            <option value="Java Developer">Java Developer</option>
            <option value="Software Engineer">Software Engineer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Full Stack Developer">Full Stack Developer</option>
          </select>
        </div>
        <div class="filter-group">
          <label><i class="fa fa-map-marker-alt me-1"></i>Location</label>
          <select class="form-select" [(ngModel)]="filterLocation" (change)="applyFilters()">
            <option value="">All Locations</option>
            <option value="Chennai">Chennai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
        <div class="filter-group">
          <label><i class="fa fa-briefcase me-1"></i>Experience</label>
          <select class="form-select" [(ngModel)]="filterExperience" (change)="applyFilters()">
            <option value="">All Experience</option>
            <option value="0-1 years">0-1 years</option>
            <option value="1-3 years">1-3 years</option>
            <option value="3-5 years">3-5 years</option>
            <option value="5+ years">5+ years</option>
          </select>
        </div>
        <div class="filter-group">
          <button class="btn btn-outline-secondary w-100" (click)="clearFilters()" style="margin-top:22px">
            <i class="fa fa-times me-1"></i>Clear Filters
          </button>
        </div>
      </div>
    </div>

    <!-- Results Count -->
    <div class="d-flex align-items-center mb-3">
      <span class="badge bg-primary me-2">{{ jobs.length }}</span>
      <span class="text-muted fw-500">jobs found</span>
      <div class="d-flex gap-2 ms-auto" style="max-width:280px">
        <input type="text" class="form-control shadow-sm" placeholder="Quick search..." [(ngModel)]="searchQuery" (keyup.enter)="search()" style="border-radius: 12px; height: 44px; border: 1px solid #e2e8f0;">
        <button class="btn btn-dark shadow-sm" (click)="search()" style="border-radius: 12px; height: 44px; padding: 0 16px;"><i class="fa fa-search"></i></button>
      </div>
    </div>

    <!-- Error Fallback -->
    <div class="alert alert-danger" *ngIf="errorMessage"><i class="fa fa-exclamation-triangle me-2"></i>{{ errorMessage }}</div>

    <!-- Job Cards -->
    <div class="row" *ngIf="!errorMessage">
      <div class="col-md-6 mb-4" *ngFor="let job of jobs; let i = index">
        <div class="card h-100 border-0 border-start border-4 border-dark" [style.animation-delay]="i*0.06+'s'" style="animation:fadeInUp .5s ease-out both">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <h5 class="card-title text-primary fw-bold mb-1">{{ job.jobTitle }}</h5>
                <h6 class="card-subtitle text-secondary fw-semibold">{{ job.companyName }}</h6>
              </div>
              <span class="badge bg-dark text-white border fw-normal">{{ job.employmentType || 'Full-time' }}</span>
            </div>
            <div class="d-flex flex-wrap gap-2 my-3">
              <span class="filter-tag"><i class="fa fa-map-marker-alt text-primary me-1"></i>{{ job.location }}</span>
              <span class="filter-tag"><i class="fa fa-briefcase text-primary me-1"></i>{{ job.experienceRequired }}</span>
              <span class="filter-tag"><i class="fa fa-calendar-alt text-primary me-1"></i>{{ job.postedDate | date:'mediumDate' }}</span>
            </div>
            <button (click)="apply(job.applyLink)" class="btn btn-outline-primary w-100 mt-auto fw-bold border-2">
              Apply Now <i class="fa fa-external-link-alt ms-2"></i>
            </button>
          </div>
        </div>
      </div>
      <div class="col-12" *ngIf="jobs.length === 0">
        <div class="alert alert-info shadow-sm"><i class="fa fa-info-circle me-2"></i>No IT jobs found matching your filters.</div>
      </div>
    </div>
  `,
  styles: [`
    .filter-bar {
      background: #fff; border-radius: 16px; padding: 20px 24px;
      box-shadow: 0 4px 15px rgba(0,0,0,.08); border: 1px solid #e2e8f0;
    }
    .filter-bar-inner { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .filter-group label { font-size: .82rem; font-weight: 700; color: #64748b; margin-bottom: 6px; display: block; text-transform: uppercase; letter-spacing: .5px; }
    .filter-tag {
      background: #f8fafc; border: 1px solid #e2e8f0; padding: 6px 14px;
      border-radius: 10px; font-size: .85rem; font-weight: 500;
    }
    @media (max-width: 768px) {
      .filter-bar-inner { grid-template-columns: 1fr 1fr; }
    }
  `]
})
export class ItJobsComponent implements OnInit {
  jobs: ItJob[] = [];
  filterRole = '';
  filterLocation = '';
  filterExperience = '';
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
    this.dataService.getItJobs().subscribe({
      next: res => this.jobs = res || [],
      error: () => this.errorMessage = 'Failed to load IT jobs.'
    });
  }

  applyFilters() {
    this.errorMessage = '';
    this.dataService.getItJobs(
      this.filterRole || undefined,
      this.filterLocation || undefined,
      this.filterExperience || undefined
    ).subscribe({
      next: res => this.jobs = res || [],
      error: () => this.errorMessage = 'Filter failed.'
    });
  }

  clearFilters() {
    this.filterRole = '';
    this.filterLocation = '';
    this.filterExperience = '';
    this.searchQuery = '';
    this.loadJobs();
  }

  search() {
    this.errorMessage = '';
    if (this.searchQuery.trim()) {
      this.dataService.searchItJobs(this.searchQuery).subscribe({
        next: res => this.jobs = res || [],
        error: () => this.errorMessage = 'Search failed.'
      });
    } else {
      this.applyFilters();
    }
  }
}
