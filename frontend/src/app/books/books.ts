import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../services/book.service';
import { ConfirmDialogComponent } from '../shared/confirm/confirm-dialog.component';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmDialogComponent],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books implements OnInit {

  books: any[] = [];
  isEditing = false;
  editingId: number | null = null;

  formBook = {
    title: '',
    author: '',
    isbn: '',
    publicationDate: ''
  };

  // ── Inline toast ──────────────────────────────────────────
  toastMessage = '';
  toastVisible = false;
  private toastTimer: any = null;

  showToast(message: string) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastMessage = message;
    this.toastVisible = true;
    this.toastTimer = setTimeout(() => {
      this.toastVisible = false;
    }, 5000);
  }
  // ─────────────────────────────────────────────────────────

  // Confirm dialog state
  confirmVisible = false;
  confirmType: 'delete' | 'update' = 'delete';
  confirmTitle = '';
  confirmMessage = '';
  confirmLabel = '';
  private pendingAction: (() => void) | null = null;

  constructor(private bookService: BookService) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe(data => {
      this.books = data;
    });
  }

  submitForm() {
    if (this.isEditing && this.editingId !== null) {
      this.confirmType = 'update';
      this.confirmTitle = 'Save Changes?';
      this.confirmMessage = 'Are you sure you want to update this book?';
      this.confirmLabel = 'Update';
      this.pendingAction = () => this.executeUpdate();
      this.confirmVisible = true;
    } else {
      this.bookService.addBook(this.formBook).subscribe((newBook: any) => {
        this.books = [...this.books, newBook];
        this.resetForm();
        this.showToast('✅ Book added successfully!');
      });
    }
  }

  private executeUpdate() {
    this.bookService.updateBook(this.editingId!, this.formBook).subscribe((updated: any) => {
      this.books = this.books.map(b => b.id === this.editingId ? updated : b);
      this.resetForm();
      this.showToast('✅ Book updated successfully!');
    });
  }

  deleteBook(id: number) {
    this.confirmType = 'delete';
    this.confirmTitle = 'Delete Book?';
    this.confirmMessage = 'This action cannot be undone. The book will be permanently removed.';
    this.confirmLabel = 'Delete';
    this.pendingAction = () => {
      this.bookService.deleteBook(id).subscribe(() => {
        this.books = this.books.filter(b => b.id !== id);
        this.showToast('🗑️ Book deleted successfully!');
      });
    };
    this.confirmVisible = true;
  }

  onConfirmed() {
    this.confirmVisible = false;
    if (this.pendingAction) {
      this.pendingAction();
      this.pendingAction = null;
    }
  }

  onCancelled() {
    this.confirmVisible = false;
    this.pendingAction = null;
  }

  editBook(book: any) {
    this.isEditing = true;
    this.editingId = book.id;
    this.formBook = {
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      publicationDate: book.publicationDate
        ? new Date(book.publicationDate).toISOString().split('T')[0]
        : ''
    };
  }

  resetForm() {
    this.isEditing = false;
    this.editingId = null;
    this.formBook = { title: '', author: '', isbn: '', publicationDate: '' };
  }
}
