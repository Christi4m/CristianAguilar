import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * HeaderComponent
 * Replicación exacta del Header de React (cristian-aguilar/Header.tsx)
 * Sticky header con logo del banco - 72px de altura
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
