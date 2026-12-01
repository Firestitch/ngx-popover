import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';

import { MatButton } from '@angular/material/button';

import { FsChipModule } from '@firestitch/chip';

import { FsPopoverDirective } from '../../../../src/app/directives/popover.directive';
import { Position } from '../../../../src/app/enums/position';
import { ColorSchemeToggleComponent } from '../color-scheme-toggle';


interface Figure {
  name: string;
  value: number;
  allTime: string;
}

@Component({
  selector: 'light-dark',
  templateUrl: './light-dark.component.html',
  styleUrls: ['./light-dark.component.scss'],
  standalone: true,
  imports: [
    DecimalPipe,
    MatButton,
    FsChipModule,
    FsPopoverDirective,
    ColorSchemeToggleComponent,
  ],
})
export class LightDarkComponent {

  public Position = Position;
  public figures: Figure[] = [
    { name: 'Impressions', value: 3217469, allTime: '52.5M' },
    { name: 'Clicks', value: 41532, allTime: '671.5K' },
    { name: 'Visits', value: 38413, allTime: '624.6K' },
    { name: 'Sign-ups', value: 1020, allTime: '15.6K' },
    { name: 'Purchases', value: 326, allTime: '5.1K' },
  ];

}
