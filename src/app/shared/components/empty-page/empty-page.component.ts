import { Component } from '@angular/core';

@Component({
  selector: 'app-empty-page',
  template: `
    <div class="main-empty-page">
      <svg width="86px" height="86px" stroke="var(--border)">
        <use xlink:href="#microphone"></use>
      </svg>

      <span>Not Found File</span>

    </div>
  `,
  styles: [`
    .main-empty-page {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      cursor: default;
    }
    .main-empty-page span {
      font-weight: 700;
      color: var(--gray);
    }
  `],
  standalone: true
})
export class EmptyPageComponent {}
