import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
// import { NxWelcome } from './nx-welcome';
import { CommonUi } from '@info-mf-poligon/common-ui';

@Component({
  imports: [RouterModule, CommonUi],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'cart';
}
