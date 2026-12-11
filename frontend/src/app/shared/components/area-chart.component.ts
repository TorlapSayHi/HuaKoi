import { Component, computed, input } from '@angular/core';
import type { TimeSeriesPoint } from '../../core/models/health.models';
import { formatTime } from '../../core/utils/format.util';

@Component({
  selector: 'app-area-chart',
  standalone: true,
  template: `
    @if (points().length < 2) {
      <div class="empty-state">No time-series data available</div>
    } @else {
      <div class="chart-wrap">
        <svg [attr.viewBox]="'0 0 ' + width + ' ' + height" class="chart-svg" preserveAspectRatio="none">
          <defs>
            <linearGradient [attr.id]="gradientId()" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" [attr.stop-color]="color()" stop-opacity="0.38" />
              <stop offset="100%" [attr.stop-color]="color()" stop-opacity="0.02" />
            </linearGradient>
          </defs>

          @for (y of gridLines(); track y) {
            <line
              [attr.x1]="padX"
              [attr.x2]="width - padX"
              [attr.y1]="y"
              [attr.y2]="y"
              stroke="#262c38"
              stroke-dasharray="3 3"
              stroke-width="1"
            />
          }

          <path [attr.d]="areaPath()" [attr.fill]="'url(#' + gradientId() + ')'" />
          <path
            [attr.d]="linePath()"
            fill="none"
            [attr.stroke]="color()"
            stroke-width="2.2"
            stroke-linejoin="round"
            stroke-linecap="round"
          />
        </svg>

        <div class="chart-axis">
          <span>{{ startLabel() }}</span>
          <span>Min {{ minVal() }} · Max {{ maxVal() }} {{ unit() }}</span>
          <span>{{ endLabel() }}</span>
        </div>
      </div>
    }
  `,
  styles: `
    .chart-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .chart-svg {
      width: 100%;
      height: 170px;
      display: block;
    }
    .chart-axis {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: var(--text-muted);
    }
  `,
})
export class AreaChartComponent {
  readonly points = input<TimeSeriesPoint[]>([]);
  readonly color = input<string>('#ff6b2c');
  readonly unit = input<string>('');
  readonly idSuffix = input<string>('default');

  readonly width = 720;
  readonly height = 180;
  readonly padX = 8;
  readonly padY = 12;

  readonly gradientId = computed(() => `grad-${this.idSuffix()}`);

  readonly minVal = computed(() => {
    const vals = this.points().map((p) => p.value);
    return vals.length ? Math.round(Math.min(...vals)) : 0;
  });

  readonly maxVal = computed(() => {
    const vals = this.points().map((p) => p.value);
    return vals.length ? Math.round(Math.max(...vals)) : 0;
  });

  readonly startLabel = computed(() => {
    const pts = this.points();
    return pts.length ? formatTime(pts[0].timestampMs) : '';
  });

  readonly endLabel = computed(() => {
    const pts = this.points();
    return pts.length ? formatTime(pts[pts.length - 1].timestampMs) : '';
  });

  readonly gridLines = computed(() => [
    this.padY,
    this.height / 2,
    this.height - this.padY,
  ]);

  private readonly coords = computed(() => {
    const pts = this.points();
    if (pts.length < 2) {
      return [];
    }
    const minT = pts[0].timestampMs;
    const maxT = pts[pts.length - 1].timestampMs;
    const spanT = Math.max(1, maxT - minT);

    const vals = pts.map((p) => p.value);
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const spanV = Math.max(1, maxV - minV);

    const innerW = this.width - this.padX * 2;
    const innerH = this.height - this.padY * 2;

    return pts.map((p) => ({
      x: this.padX + ((p.timestampMs - minT) / spanT) * innerW,
      y: this.padY + innerH - ((p.value - minV) / spanV) * innerH,
    }));
  });

  readonly linePath = computed(() => {
    const c = this.coords();
    if (c.length < 2) {
      return '';
    }
    return c
      .map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(' ');
  });

  readonly areaPath = computed(() => {
    const c = this.coords();
    const line = this.linePath();
    if (!line || c.length < 2) {
      return '';
    }
    const bottom = this.height - this.padY;
    return `${line} L${c[c.length - 1].x.toFixed(1)},${bottom} L${c[0].x.toFixed(1)},${bottom} Z`;
  });
}
