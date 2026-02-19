import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ToastMessage {
    message: string;
    type: 'success' | 'error';
    id: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
    private counter = 0;
    private _toast$ = new Subject<ToastMessage>();
    readonly toast$ = this._toast$.asObservable();

    show(message: string, type: 'success' | 'error' = 'success') {
        this._toast$.next({ message, type, id: ++this.counter });
    }
}
