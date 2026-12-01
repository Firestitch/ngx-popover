import { Component } from '@angular/core';
import { environment } from '@env';
import { FsExampleModule } from '@firestitch/example';
import { KitchenSinkComponent } from '../kitchen-sink/kitchen-sink.component';
import { LightDarkComponent } from '../light-dark/light-dark.component';
import { PanelComponent } from '../panel/panel.component';


@Component({
    templateUrl: 'examples.component.html',
    standalone: true,
    imports: [FsExampleModule, KitchenSinkComponent, LightDarkComponent, PanelComponent]
})
export class ExamplesComponent {
  public config = environment;
}
