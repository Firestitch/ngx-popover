import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';

import { FsColorScheme } from '@firestitch/style';


/**
 * Light, Dark or System for the whole playground. FsColorScheme marks <html>
 * with `theme-dark`, which is all fs-popover reads: it is not told the scheme.
 */
@Component({
  selector: 'color-scheme-toggle',
  templateUrl: './color-scheme-toggle.component.html',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonToggleGroup,
    MatButtonToggle,
  ],
})
export class ColorSchemeToggleComponent {

  public colorScheme = inject(FsColorScheme);

}
