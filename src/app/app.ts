import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import {SvgIconsComponent} from '@shared/components';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SvgIconsComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
