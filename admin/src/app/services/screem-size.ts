import { MediaMatcher } from '@angular/cdk/layout';
import { Injectable, signal, Signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScreenSize {
  private mobileQuery: MediaQueryList;
  private readonly _isMobile = signal(false);

  constructor(private mediaMatcher: MediaMatcher) {
    this.mobileQuery = this.mediaMatcher.matchMedia('(max-width: 600px)');
    this._isMobile.set(this.mobileQuery.matches);

    const updateIsMobile = (event: MediaQueryListEvent | MediaQueryList) => {
      this._isMobile.set(event.matches);
    };

    // ✅ Compatibilidad: usa addEventListener si existe, sino addListener
    if (this.mobileQuery.addEventListener) {
      this.mobileQuery.addEventListener('change', updateIsMobile);
    } else {
      this.mobileQuery.addListener(updateIsMobile);
    }
  }

  get isMobile(): Signal<boolean> {
    return this._isMobile;
  }
}
