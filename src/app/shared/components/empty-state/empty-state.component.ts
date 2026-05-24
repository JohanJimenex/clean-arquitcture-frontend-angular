import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <section class="empty-state">
      <p class="eyebrow">{{ eyebrow() }}</p>
      <h3>{{ title() }}</h3>
      <p>{{ description() }}</p>
    </section>
  `,
  styles: [
    `
      .empty-state {
        border: 1px dashed rgba(23, 49, 62, 0.2);
        border-radius: var(--radius-md);
        padding: 24px;
        text-align: center;
        background: rgba(255, 255, 255, 0.4);
      }

      .eyebrow {
        margin: 0 0 8px;
        color: var(--secondary);
        text-transform: uppercase;
        letter-spacing: 0.12em;
        font-size: 0.78rem;
        font-weight: 800;
      }

      h3 {
        margin: 0 0 8px;
        font-family: var(--font-display);
      }

      p {
        margin: 0;
        color: var(--muted);
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmptyStateComponent {
  public readonly eyebrow = input('Sin datos');
  public readonly title = input('No hay resultados');
  public readonly description = input('Ajusta los filtros o crea un nuevo elemento.');
}
