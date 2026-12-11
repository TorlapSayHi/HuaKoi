import { Routes } from '@angular/router';
import { HeartRateComponent } from './features/heart-rate/heart-rate.component';
import { OverviewComponent } from './features/overview/overview.component';
import { SleepComponent } from './features/sleep/sleep.component';
import { WorkoutDetailComponent } from './features/workout-detail/workout-detail.component';
import { WorkoutsComponent } from './features/workouts/workouts.component';
import { ShellComponent } from './layout/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      { path: 'overview', component: OverviewComponent },
      { path: 'workouts', component: WorkoutsComponent },
      { path: 'workouts/:id', component: WorkoutDetailComponent },
      { path: 'heart-rate', component: HeartRateComponent },
      { path: 'sleep', component: SleepComponent },
    ],
  },
  { path: '**', redirectTo: 'overview' },
];
