import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  template: `
    @if (open()) {
      <div class="backdrop" (click)="cancel.emit()">
        <section class="dialog" (click)="$event.stopPropagation()">
          <p class="eyebrow">Confirmación</p>
          <h3>{{ title() }}</h3>
          <p>{{ description() }}</p>
          <div class="actions">
            <button type="button" class="ghost" (click)="cancel.emit()">Cancelar</button>
            <button type="button" class="solid" (click)="confirm.emit()">{{ actionLabel() }}</button>
          </div>
        </section>
      </div>
    }
  `,
  styles: [
    `
      .backdrop {
        position: fixed;
        inset: 0;
        background: rgba(14, 31, 40, 0.42);
        display: grid;
        place-items: center;
        padding: 24px;
      }

      .dialog {
        width: min(420px, 100%);
        background: var(--surface-strong);
        border-radius: var(--radius-md);
        padding: 24px;
        box-shadow: var(--shadow);
      }

      .eyebrow {
        color: var(--accent);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        font-size: 0.78rem;
        font-weight: 800;
      }

      h3 {
        margin: 8px 0 10px;
        font-family: var(--font-display);
      }

      p {
        margin: 0;
        color: var(--muted);
      }

      .actions {
        display: flex;
        justify-content: end;
        gap: 12px;
        margin-top: 20px;
      }

      button {
        border: 0;
        border-radius: 999px;
        padding: 11px 16px;
        cursor: pointer;
        font-weight: 700;
      }

      .ghost {
        background: rgba(23, 49, 62, 0.08);
      }

      .solid {
        background: var(--accent);
        color: white;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmDialogComponent {
  public readonly open = input(false);
  public readonly title = input('¿Seguro?');
  public readonly description = input('Esta acción se ejecutará de inmediato.');
  public readonly actionLabel = input('Confirmar');

  public readonly confirm = output<void>();
  public readonly cancel = output<void>();
}
