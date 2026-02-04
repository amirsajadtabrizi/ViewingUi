import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';

import {TopBar} from '@mainPage/components';

@Component({
  selector: 'app-main-page',
  imports: [
    TopBar,
    RouterOutlet
  ],
  template: `
    <app-top-bar></app-top-bar>
    <div class="main-container">
      <div class="container-box">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: `
    .main-container {
      height: calc(100% - 92px);
      background-color: var(--hover);
      display: flex;
      flex-direction: column;
      overflow-y: auto;

      @media only screen and (max-width: 600px) {
        background-color: var(--white);
      }
      @media only screen and (max-width: 1040px) {
        padding: 20px;
      }
      @media only screen and (min-width: 1041px) and (max-width: 1100px) {
        padding: 20px calc((100% - 1030px)/2);
      }
      @media only screen and (min-width: 1101px) {
        padding: 20px 30px;
      }
    }
    .container-box {
      flex: 1 1 auto;
      box-shadow: 0 2px 10px 0 #00000033;
      background-color: var(--white);
      border: 1px solid var(--border);
      border-radius: 6px;

      @media only screen and (max-width: 600px) {
        padding: 20px 0;
        box-shadow: none;
        //background-color: var(--white);
        border: none;
        border-radius: 0;
      }
      @media only screen and (min-width: 601px) and (max-width: 1096px) {
        padding: 20px;
      }
      @media only screen and (min-width: 1096px) {
        padding: 20px 48px;
      }
    }
  `
})
export class MainPage {

}
