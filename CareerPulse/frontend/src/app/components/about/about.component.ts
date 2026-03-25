import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container py-5">
      <div class="text-center mb-5">
        <span class="badge bg-purple-soft text-purple mb-2 px-3 py-2 rounded-pill fw-bold">OUR VISION</span>
        <h1 class="fw-bold display-5 mb-3"><span class="text-gradient">About CareerPulse</span></h1>
        <p class="text-secondary mx-auto lead" style="max-width: 600px">An AI-powered smart career hub designed to bridge the gap between skill building and job application directly correctly.</p>
      </div>

      <div class="row g-4 justify-content-center">
        <!-- Card 1: Job Aggregator -->
        <div class="col-md-4">
          <div class="about-card p-4 h-100 shadow-sm">
            <div class="icon-circle mb-3"><i class="fa fa-briefcase text-gradient fs-4"></i></div>
            <h5 class="fw-bold text-gradient">Smart Job Scraping</h5>
            <p class="text-secondary small">Automatically aggregates corresponding IT & Government jobs layout feeds directly from live portals strictly effectively accurately.</p>
          </div>
        </div>

        <!-- Card 2: AI Roadmaps -->
        <div class="col-md-4">
          <div class="about-card p-4 h-100 shadow-sm">
            <div class="icon-circle mb-3 bg-light text-gradient"><i class="fa fa-road fs-4"></i></div>
            <h5 class="fw-bold text-gradient">AI-Powered Roadmaps</h5>
            <p class="text-secondary small">Custom generated visual timeline steps with supporting official Documentation and YouTube videos offsets securely anchoring smoothly.</p>
          </div>
        </div>

        <!-- Card 3: Secure Auth -->
        <div class="col-md-4">
          <div class="about-card p-4 h-100 shadow-sm">
            <div class="icon-circle mb-3 bg-light text-gradient"><i class="fa fa-shield-alt fs-4"></i></div>
            <h5 class="fw-bold text-gradient">Safe Redirection</h5>
            <p class="text-secondary small">Auth-locked redirects allow authenticated candidate endpoints trigger Apply buttons securely without losing track buffers easily.</p>
          </div>
        </div>
      </div>

      <div class="mt-5 p-4 bg-glass border-1 border-light mx-auto" style="max-width:800px; border-radius: 16px;">
        <h4 class="fw-bold text-gradient mb-3 text-center">Project Objective</h4>
        <p class="text-secondary lh-lg mb-0 text-center">
          The core objective of CareerPulse is to provide users not only with live updates but also **accurate guidance lines**. 
          We eliminate manual search benchmarks using modern visual design algorithms and AI structures to optimize your career path securely easily successfully.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .text-gradient { background: linear-gradient(135deg, #4f46e5, #9333ea); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .bg-purple-soft { background: #f3e8ff; }
    .text-purple { color: #8b5cf6; }
    .bg-fuchsia-soft { background: #fdf4ff; }
    .text-fuchsia { color: #d946ef; }
    .bg-success-soft { background: #f0fdf4; }
    .text-success { color: #22c55e; }

    .about-card { background: #ffffff; border-radius: 16px; border: 1px solid #f1f5f9; transition: transform 0.3s; }
    .about-card:hover { transform: translateY(-5px); }
    .icon-circle { width: 44px; height: 44px; border-radius: 10px; background: #e0f2fe; display: flex; align-items: center; justify-content: center; }
    
    .bg-glass { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); }
  `]
})
export class AboutComponent {}
