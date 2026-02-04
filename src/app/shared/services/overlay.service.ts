import { Injectable } from '@angular/core';
import {BehaviorSubject} from "rxjs";

@Injectable()
export class OverlayService {
  count = 0;
  _loading$!: BehaviorSubject<boolean>;
  constructor() {
    this._loading$ = new BehaviorSubject(false);
  }

  show() {
    this._loading$.next(true);
    this.count++;
  }

  hide() {
    this.count--;
    if (this.count === 0) {
      this._loading$.next(false);
    }
  }
}
