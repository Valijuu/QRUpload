import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { GALLERY_URL } from '../../app/route-paths';

@Component({
  selector: 'app-buttons',
  templateUrl: './buttons.html',
  styleUrl: './buttons.css',
})
export class Buttons {
  private readonly router = inject(Router);
  readonly galleryButtonText = 'Zu den Fotos';

  protected readonly busy = signal(false);

  /** Der Guard wartet auf das Backend, bis dahin zeigt der Button einen Ladekreis. */
  async openGallery(): Promise<void> {
    if (this.busy()) {
      return;
    }
    this.busy.set(true);
    try {
      await this.router.navigate([GALLERY_URL]);
    } finally {
      this.busy.set(false);
    }
  }
}
