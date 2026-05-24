import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  protected readonly architectureLayers = [
    'Presentation: componentes, páginas y facades.',
    'Application: casos de uso y servicios de orquestación.',
    'Domain: reglas, entidades y contratos puros.',
    'Infrastructure: adapters, DTOs, datasources y repositories.'
  ];
}
