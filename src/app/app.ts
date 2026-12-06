/*
 * File: app.ts
 * Author: Ficsor Anett
 * Copyright: 2026, Ficsor Anett
 * Group: szoftE2
 * Date: 2026-12-06
 * Github: https://github.com/anettficsor/zeneialbum
 * Licenc: MIT
 */

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}