import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-confirm-dialog',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div *ngIf="visible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      (click)="onOverlayClick($event)"
    >
      <div
        class="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 animate-dialog-in"
        (click)="$event.stopPropagation()"
      >
        <!-- Icon -->
        <div class="mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center"
          [class]="iconBg">
          <svg class="w-6 h-6" [class]="iconColor" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path *ngIf="type === 'delete'" stroke-linecap="round" stroke-linejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            <path *ngIf="type === 'update'" stroke-linecap="round" stroke-linejoin="round"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
          </svg>
        </div>

        <h3 class="text-center text-base font-semibold text-gray-900 mb-1">{{ title }}</h3>
        <p class="text-center text-sm text-gray-500 mb-6">{{ message }}</p>

        <div class="flex gap-3">
          <button
            (click)="cancel()"
            class="flex-1 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700
                   hover:bg-gray-50 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            Cancel
          </button>
          <button
            (click)="confirm()"
            [class]="confirmBtnClass"
            class="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white
                   transition-all duration-150 focus:outline-none focus:ring-2"
          >
            {{ confirmLabel }}
          </button>
        </div>
      </div>
    </div>
  `,
    styles: [`
    @keyframes dialogIn {
      from { opacity: 0; transform: scale(0.92) translateY(12px); }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }
    .animate-dialog-in {
      animation: dialogIn 0.2s ease-out forwards;
    }
  `]
})
export class ConfirmDialogComponent {
    @Input() visible = false;
    @Input() type: 'delete' | 'update' = 'delete';
    @Input() title = 'Are you sure?';
    @Input() message = 'This action cannot be undone.';
    @Input() confirmLabel = 'Confirm';
    @Output() confirmed = new EventEmitter<void>();
    @Output() cancelled = new EventEmitter<void>();

    get iconBg() {
        return this.type === 'delete' ? 'bg-red-50' : 'bg-amber-50';
    }
    get iconColor() {
        return this.type === 'delete' ? 'text-red-500' : 'text-amber-500';
    }
    get confirmBtnClass() {
        return this.type === 'delete'
            ? 'bg-red-600 hover:bg-red-700 focus:ring-red-400'
            : 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-400';
    }

    confirm() { this.confirmed.emit(); }
    cancel() { this.cancelled.emit(); }
    onOverlayClick(e: MouseEvent) { this.cancelled.emit(); }
}
