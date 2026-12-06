/*
 * File: app.routes.ts
 * Author: Ficsor Anett
 * Copyright: 2026, Ficsor Anett
 * Group: szoftE2
 * Date: 2026-12-06
 * Github: https://github.com/anettficsor/zeneialbum
 * Licenc: MIT
 */

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Albumok } from './albumok/albumok';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'albumok', component: Albumok },
  { path: 'about', component: About },
  { path: '**', redirectTo: '' }
];