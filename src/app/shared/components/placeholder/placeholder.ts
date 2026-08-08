import { Component, input } from '@angular/core';
import { Topic } from '../../../core/topics';

/**
 * Generic "coming soon" page for modules that aren't built yet.
 * The `topic` input is bound from the route's `data.topic` via
 * withComponentInputBinding(), so one component serves every placeholder route.
 */
@Component({
  selector: 'app-placeholder',
  templateUrl: './placeholder.html',
  styleUrl: './placeholder.scss',
})
export class Placeholder {
  readonly topic = input<Topic>();
}
