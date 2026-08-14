import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../../shared/components/code-block/code-block';

interface Row {
  feature: string;
  io: string;
  model: string;
}

@Component({
  selector: 'app-tpl-two-way',
  imports: [RouterLink, CodeBlock],
  templateUrl: './two-way.html',
  styleUrl: './two-way.scss',
})
export class TwoWay {
  // banana-in-a-box syntax = property binding + event binding
  readonly syntax = `<!-- [()] = [property] + (event) -->
<input [(ngModel)]="name" />

<!-- desugars to -->
<input [ngModel]="name" (ngModelChange)="name = $event" />`;

  // forms
  readonly forms = `import { FormsModule } from '@angular/forms';

@Component({ imports: [FormsModule] })
export class ProfileForm {
  name = 'Ada';
}

// template — [(ngModel)] keeps field ⇄ property in sync
<input [(ngModel)]="name" />
<p>Hello {{ name }}</p>`;

  // between components — usage (parent owns the state)
  readonly betweenCode = `// app.ts — parent owns the initial state
@Component({
  imports: [Counter],
  template: \`<app-counter [(count)]="initialCount" />\`,
})
export class App {
  initialCount = 18;          // stays in sync with the child
}`;

  // enabling — what the child must expose
  readonly enableCode = `// counter.ts — child exposes a model property
import { Component, model } from '@angular/core';

export class Counter {
  count = model<number>(0);            // two-way bindable

  updateCount(amount: number) {
    this.count.update(c => c + amount); // change flows back to the parent
  }
}`;

  readonly cmp: Row[] = [
    { feature: 'Lines of code', io: '2 properties', model: '1 property' },
    { feature: 'Setter updates', io: 'Manual emit', model: 'Automatic' },
    { feature: 'Readability', io: 'More verbose', model: 'Cleaner' },
    { feature: 'Angular version', io: 'All versions', model: '17+' },
    { feature: 'Performance', io: 'Good', model: 'Optimized (signals)' },
  ];
}
