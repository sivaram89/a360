import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cmp-angular-elements',
  imports: [RouterLink],
  templateUrl: './angular-elements.html',
  styleUrl: './angular-elements.scss',
})
export class AngularElements {
  readonly companyTree = `Company XYZ
├─ Frontend Team   → Uses Angular
├─ Mobile Team     → Uses React Native
├─ Dashboard Team  → Uses React
├─ Marketing Site  → Plain HTML/JavaScript
└─ Admin Portal    → Uses Vue`;

  readonly without = `Angular Team:
  → Builds date-picker in Angular   (2 weeks)

React Team:
  → "Can't use it, it's Angular"
  → Rebuilds it in React            (2 weeks)

Vue Team:
  → Rebuilds it in Vue              (2 weeks)

Marketing Site:
  → Rebuilds with plain JS          (2 weeks)

Total: 8 weeks of duplicate work 😤`;

  readonly withCustom = `Angular Team:     <my-date-picker></my-date-picker>  ✅
React Team:       <my-date-picker></my-date-picker>  ✅
Vue Team:         <my-date-picker></my-date-picker>  ✅
Marketing (HTML): <my-date-picker></my-date-picker>  ✅`;

  readonly libraryOld = `Angular version of library
React version of library
Vue version of library
Svelte version of library
= 4 codebases to maintain`;

  readonly libraryNew = `ONE library that works everywhere
<my-button>Click me</my-button>
<my-modal>Content</my-modal>
<my-date-picker></my-date-picker>
= 1 codebase, used by all teams`;

  readonly quickUse = `<!-- Use it like regular HTML -->
<my-popup message="Use Angular!" />`;
}
