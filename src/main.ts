import { bootstrapApplication } from '@angular/platform-browser';
import {enableProdMode} from '@angular/core';
import {
  AllCommunityModule,
  AllEnterpriseModule,
  LicenseManager,
} from "ag-grid-enterprise";
import {
  ModuleRegistry,
  provideGlobalGridOptions,
} from 'ag-grid-community';

import {environment} from './environments/environment';
import {App} from '@app/app';
import {appConfig} from '@app/app.config';


if(environment.production) {enableProdMode();}

provideGlobalGridOptions({ theme: "legacy"});

ModuleRegistry.registerModules([
  AllCommunityModule,AllEnterpriseModule
]);

LicenseManager.setLicenseKey("IRDEVELOPERS_COM_NDEwMjM0NTgwMDAwMA==f08aae16269f416fe8d65bbf9396be5f");

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
