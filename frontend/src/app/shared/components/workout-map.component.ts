import {
  AfterViewInit,
  Component,
  ElementRef,
  OnChanges,
  OnDestroy,
  input,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';
import type { GpsPoint } from '../../core/models/health.models';

@Component({
  selector: 'app-workout-map',
  standalone: true,
  template: `
    @if (points().length === 0) {
      <div class="empty-state">No GPS route points available for this workout</div>
    } @else {
      <div #mapContainer class="map-box"></div>
    }
  `,
  styles: `
    .map-box {
      width: 100%;
      height: 360px;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      background: #0b0d10;
    }
  `,
})
export class WorkoutMapComponent implements AfterViewInit, OnChanges, OnDestroy {
  readonly points = input<GpsPoint[]>([]);
  private readonly mapContainer = viewChild<ElementRef<HTMLDivElement>>('mapContainer');

  private map: L.Map | null = null;
  private routeLayer: L.LayerGroup | null = null;

  ngAfterViewInit(): void {
    this.renderMap();
  }

  ngOnChanges(): void {
    this.renderMap();
  }

  ngOnDestroy(): void {
    this.map?.remove();
    this.map = null;
  }

  private renderMap(): void {
    const container = this.mapContainer()?.nativeElement;
    const pts = this.points();
    if (!container || pts.length === 0) {
      return;
    }

    if (!this.map) {
      this.map = L.map(container, {
        zoomControl: true,
        attributionControl: false,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
      }).addTo(this.map);

      this.routeLayer = L.layerGroup().addTo(this.map);
    }

    this.routeLayer?.clearLayers();

    const latLngs: L.LatLngExpression[] = pts.map((p) => [p.lat, p.lng]);
    const polyline = L.polyline(latLngs, {
      color: '#ff6b2c',
      weight: 4,
      opacity: 0.95,
    }).addTo(this.routeLayer!);

    L.circleMarker(latLngs[0], {
      radius: 6,
      color: '#22c55e',
      fillColor: '#22c55e',
      fillOpacity: 1,
    })
      .bindTooltip('Start')
      .addTo(this.routeLayer!);

    L.circleMarker(latLngs[latLngs.length - 1], {
      radius: 6,
      color: '#ef4444',
      fillColor: '#ef4444',
      fillOpacity: 1,
    })
      .bindTooltip('Finish')
      .addTo(this.routeLayer!);

    this.map.fitBounds(polyline.getBounds(), { padding: [24, 24] });
  }
}
