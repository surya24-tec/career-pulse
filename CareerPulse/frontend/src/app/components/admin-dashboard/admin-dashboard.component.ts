import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { News, ItJob, GovJob } from '../../models/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="mb-4">
      <h2><i class="fa fa-tachometer-alt text-primary me-2" style="opacity:.7"></i>Admin Dashboard</h2>
    </div>

    <div class="alert alert-danger" *ngIf="errorMessage"><i class="fa fa-exclamation-triangle me-2"></i>{{ errorMessage }}</div>

    <ul class="nav nav-tabs mb-4">
      <li class="nav-item">
        <a class="nav-link fw-bold" [class.active]="activeTab==='news'" (click)="activeTab='news'" style="cursor:pointer">
          <i class="fa fa-newspaper me-1"></i>News
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link fw-bold" [class.active]="activeTab==='it'" (click)="activeTab='it'" style="cursor:pointer">
          <i class="fa fa-laptop-code me-1"></i>IT Jobs
        </a>
      </li>
      <li class="nav-item">
        <a class="nav-link fw-bold" [class.active]="activeTab==='gov'" (click)="activeTab='gov'" style="cursor:pointer">
          <i class="fa fa-landmark me-1"></i>Gov Jobs
        </a>
      </li>
    </ul>

    <!-- ── NEWS TAB ── -->
    <div *ngIf="activeTab==='news'">
      <div class="card mb-4 border-0 shadow-sm">
        <div class="card-header bg-primary text-white fw-bold"><i class="fa fa-plus me-2"></i>Add News</div>
        <div class="card-body">
          <form (ngSubmit)="addNews()" #nf="ngForm">
            <div class="row">
              <div class="col-md-6 mb-3"><label class="form-label fw-bold">Title</label><input type="text" class="form-control" [(ngModel)]="newNews.title" name="t" required></div>
              <div class="col-md-3 mb-3">
                <label class="form-label fw-bold">Category</label>
                <select class="form-select" [(ngModel)]="newNews.category" name="c" required>
                  <option *ngFor="let c of categories" [value]="c">{{c}}</option>
                </select>
              </div>
              <div class="col-md-3 mb-3">
                <label class="form-label fw-bold">Language</label>
                <select class="form-select" [(ngModel)]="newNews.language" name="l" required>
                  <option value="english">English</option>
                  <option value="tamil">Tamil</option>
                </select>
              </div>
              <div class="col-md-4 mb-3"><label class="form-label fw-bold">Source</label><input type="text" class="form-control" [(ngModel)]="newNews.source" name="s" required></div>
              <div class="col-md-4 mb-3"><label class="form-label fw-bold">News URL</label><input type="text" class="form-control" [(ngModel)]="newNews.newsUrl" name="nu"></div>
              <div class="col-md-4 mb-3"><label class="form-label fw-bold">Image URL</label><input type="text" class="form-control" [(ngModel)]="newNews.imageUrl" name="iu"></div>
              <div class="col-12 mb-3"><label class="form-label fw-bold">Description</label><textarea class="form-control" rows="3" [(ngModel)]="newNews.description" name="d" required></textarea></div>
            </div>
            <button type="submit" class="btn btn-primary fw-bold px-4" [disabled]="!nf.valid"><i class="fa fa-plus me-1"></i>Add News</button>
          </form>
        </div>
      </div>
      <div class="table-responsive bg-white p-3 rounded shadow-sm border">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light"><tr><th>ID</th><th>Title</th><th>Category</th><th>Lang</th><th>Source</th><th class="text-end">Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let i of newsList">
              <td>#{{i.id}}</td><td class="fw-bold" style="max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{i.title}}</td>
              <td><span class="badge bg-secondary">{{i.category}}</span></td>
              <td><span class="badge" [class.bg-primary]="i.language==='english'" [class.bg-warning]="i.language==='tamil'">{{i.language}}</span></td>
              <td>{{i.source}}</td>
              <td class="text-end"><button class="btn btn-sm btn-outline-danger" (click)="deleteNews(i.id!)"><i class="fa fa-trash"></i></button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ── IT JOBS TAB ── -->
    <div *ngIf="activeTab==='it'">
      <div class="card mb-4 border-0 shadow-sm">
        <div class="card-header bg-primary text-white fw-bold"><i class="fa fa-plus me-2"></i>Add IT Job</div>
        <div class="card-body">
          <form (ngSubmit)="addItJob()" #itf="ngForm">
            <div class="row">
              <div class="col-md-6 mb-3"><label class="form-label fw-bold">Company</label><input type="text" class="form-control" [(ngModel)]="newItJob.companyName" name="cn" required></div>
              <div class="col-md-6 mb-3"><label class="form-label fw-bold">Job Title</label><input type="text" class="form-control" [(ngModel)]="newItJob.jobTitle" name="jt" required></div>
              <div class="col-md-3 mb-3">
                <label class="form-label fw-bold">Location</label>
                <select class="form-select" [(ngModel)]="newItJob.location" name="loc" required>
                  <option value="Chennai">Chennai</option><option value="Bangalore">Bangalore</option>
                  <option value="Hyderabad">Hyderabad</option><option value="Remote">Remote</option>
                </select>
              </div>
              <div class="col-md-3 mb-3">
                <label class="form-label fw-bold">Experience</label>
                <select class="form-select" [(ngModel)]="newItJob.experienceRequired" name="exp" required>
                  <option value="0-1 years">0-1 years</option><option value="1-3 years">1-3 years</option>
                  <option value="3-5 years">3-5 years</option><option value="5+ years">5+ years</option>
                </select>
              </div>
              <div class="col-md-3 mb-3"><label class="form-label fw-bold">Type</label><input type="text" class="form-control" [(ngModel)]="newItJob.employmentType" name="et" value="Full-time" required></div>
              <div class="col-md-3 mb-3"><label class="form-label fw-bold">Apply Link</label><input type="text" class="form-control" [(ngModel)]="newItJob.applyLink" name="al" required></div>
            </div>
            <button type="submit" class="btn btn-primary fw-bold px-4" [disabled]="!itf.valid"><i class="fa fa-plus me-1"></i>Add IT Job</button>
          </form>
        </div>
      </div>
      <div class="table-responsive bg-white p-3 rounded shadow-sm border">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light"><tr><th>ID</th><th>Company</th><th>Role</th><th>Location</th><th>Exp</th><th class="text-end">Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let j of itJobList">
              <td>#{{j.id}}</td><td class="fw-bold">{{j.companyName}}</td><td>{{j.jobTitle}}</td><td>{{j.location}}</td><td>{{j.experienceRequired}}</td>
              <td class="text-end"><button class="btn btn-sm btn-outline-danger" (click)="deleteItJob(j.id!)"><i class="fa fa-trash"></i></button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ── GOV JOBS TAB ── -->
    <div *ngIf="activeTab==='gov'">
      <div class="card mb-4 border-0 shadow-sm">
        <div class="card-header bg-success text-white fw-bold"><i class="fa fa-plus me-2"></i>Add Government Job</div>
        <div class="card-body">
          <form (ngSubmit)="addGovJob()" #gf="ngForm">
            <div class="row">
              <div class="col-md-6 mb-3"><label class="form-label fw-bold">Job Title</label><input type="text" class="form-control" [(ngModel)]="newGovJob.jobTitle" name="gjt" required></div>
              <div class="col-md-6 mb-3"><label class="form-label fw-bold">Organization</label><input type="text" class="form-control" [(ngModel)]="newGovJob.organization" name="go" required></div>
              <div class="col-md-3 mb-3">
                <label class="form-label fw-bold">Qualification</label>
                <select class="form-select" [(ngModel)]="newGovJob.qualification" name="gq" required>
                  <option value="10th">10th</option><option value="12th">12th</option><option value="Diploma">Diploma</option>
                  <option value="Degree">Degree</option><option value="Engineering">Engineering</option>
                </select>
              </div>
              <div class="col-md-3 mb-3"><label class="form-label fw-bold">Location/State</label><input type="text" class="form-control" [(ngModel)]="newGovJob.location" name="gl" required></div>
              <div class="col-md-3 mb-3"><label class="form-label fw-bold">Last Date</label><input type="text" class="form-control" placeholder="2026-05-15" [(ngModel)]="newGovJob.lastDate" name="gld" required></div>
              <div class="col-md-3 mb-3"><label class="form-label fw-bold">Apply Link</label><input type="text" class="form-control" [(ngModel)]="newGovJob.applyLink" name="gal" required></div>
            </div>
            <button type="submit" class="btn btn-success fw-bold px-4" [disabled]="!gf.valid"><i class="fa fa-plus me-1"></i>Add Gov Job</button>
          </form>
        </div>
      </div>
      <div class="table-responsive bg-white p-3 rounded shadow-sm border">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light"><tr><th>ID</th><th>Title</th><th>Org</th><th>Qual</th><th>State</th><th>Last Date</th><th class="text-end">Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let j of govJobList">
              <td>#{{j.id}}</td><td class="fw-bold">{{j.jobTitle}}</td><td>{{j.organization}}</td>
              <td><span class="badge bg-info text-dark">{{j.qualification}}</span></td>
              <td>{{j.location}}</td><td class="text-danger fw-bold">{{j.lastDate}}</td>
              <td class="text-end"><button class="btn btn-sm btn-outline-danger" (click)="deleteGovJob(j.id!)"><i class="fa fa-trash"></i></button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'news';
  errorMessage = '';
  categories = ['Technology','Business','Politics','Sports','Entertainment','Education'];

  newsList: News[] = [];
  itJobList: ItJob[] = [];
  govJobList: GovJob[] = [];

  newNews: News = { title:'', description:'', source:'', newsUrl:'', category:'Technology', language:'english', imageUrl:'' };
  newItJob: ItJob = { companyName:'', jobTitle:'', location:'Chennai', experienceRequired:'1-3 years', employmentType:'Full-time', applyLink:'' };
  newGovJob: GovJob = { jobTitle:'', organization:'', qualification:'Degree', location:'All India', lastDate:'', applyLink:'' };

  constructor(private dataService: DataService) {}
  ngOnInit() { this.loadData(); }

  loadData() {
    this.errorMessage = '';
    this.dataService.getNews().subscribe({ next: r => this.newsList = r||[], error: () => this.errorMessage = 'Load failed.' });
    this.dataService.getItJobs().subscribe({ next: r => this.itJobList = r||[], error: () => this.errorMessage = 'Load failed.' });
    this.dataService.getGovJobs().subscribe({ next: r => this.govJobList = r||[], error: () => this.errorMessage = 'Load failed.' });
  }

  addNews() { this.dataService.createNews(this.newNews).subscribe(() => { this.loadData(); this.newNews = { title:'',description:'',source:'',newsUrl:'',category:'Technology',language:'english',imageUrl:'' }; }); }
  addItJob() { this.dataService.createItJob(this.newItJob).subscribe(() => { this.loadData(); this.newItJob = { companyName:'',jobTitle:'',location:'Chennai',experienceRequired:'1-3 years',employmentType:'Full-time',applyLink:'' }; }); }
  addGovJob() { this.dataService.createGovJob(this.newGovJob).subscribe(() => { this.loadData(); this.newGovJob = { jobTitle:'',organization:'',qualification:'Degree',location:'All India',lastDate:'',applyLink:'' }; }); }

  deleteNews(id: number) { if(confirm('Delete?')) this.dataService.deleteNews(id).subscribe(() => this.loadData()); }
  deleteItJob(id: number) { if(confirm('Delete?')) this.dataService.deleteItJob(id).subscribe(() => this.loadData()); }
  deleteGovJob(id: number) { if(confirm('Delete?')) this.dataService.deleteGovJob(id).subscribe(() => this.loadData()); }
}
