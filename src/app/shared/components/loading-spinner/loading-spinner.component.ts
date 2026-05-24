import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-wrapper" [class.compact]="compact()">
      <span class="spinner"></span>
      <p>{{ label() }}</p>
    </div>
  `,
  styles: [
    `
      .spinner-wrapper {
        display: grid;
        place-items: center;
        gap: 12px;
        padding: 24px;
        color: var(--muted);
      }

      .spinner-wrapper.compact {
        padding: 8px;
      }

      .spinner {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 3px solid rgba(23, 49, 62, 0.14);
        border-top-color: var(--accent);
        animation: spin 0.9s linear infinite;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingSpinnerComponent {
  public readonly label = input('Cargando...');
  public readonly compact = input(false);
}
