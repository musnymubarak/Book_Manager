import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ToastService, ToastMessage } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none" aria-live="polite">
      <div
        *ngFor="let toast of toasts"
        [class]="getToastClass(toast.type)"
        class="pointer-events-auto relative flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-lg
               min-w-[260px] max-w-xs text-sm font-medium overflow-hidden animate-slide-in"
      >
        <!-- Success icon -->
        <svg *ngIf="toast.type === 'success'"
          class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <!-- Error icon -->
        <svg *ngIf="toast.type === 'error'"
          class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>

        <span>{{ toast.message }}</span>

        <!-- Progress bar -->
        <div class="absolute bottom-0 left-0 h-0.5 bg-white/40 animate-shrink" style="width:100%"></div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(120%); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes shrink {
      from { width: 100%; }
      to   { width: 0%; }
    }
    .animate-slide-in { animation: slideIn 0.3s ease-out forwards; }
    .animate-shrink   { animation: shrink 5s linear forwards; }
  `]
})
export class ToastComponent implements OnInit, OnDestroy {
  toasts: ToastMessage[] = [];
  private sub!: Subscription;

  constructor(private toastService: ToastService) { }

  ngOnInit() {
    this.sub = this.toastService.toast$.subscribe(toast => {
      this.toasts.push(toast);
      setTimeout(() => {
        this.toasts = this.toasts.filter(t => t.id !== toast.id);
      }, 5000);
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  getToastClass(type: 'success' | 'error') {
    return type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white';
  }
}
