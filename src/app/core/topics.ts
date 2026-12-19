/**
 * Single source of truth for the learning modules.
 * Both the sidebar navigation and the route table are built from this,
 * so adding/enabling a topic is a one-line change here.
 */
import { LOCAL_TOPICS } from '../local/local';

export interface Topic {
  no: string; // '01'
  path: string; // route path, e.g. 'javascript'
  label: string;
  icon: string; // emoji
  blurb: string; // one-line "what it covers" for the placeholder
  done?: boolean; // is the real module built yet?
}

export interface TopicGroup {
  title: string;
  topics: Topic[];
}

export const TOPIC_GROUPS: TopicGroup[] = [
  {
    title: 'Foundations',
    topics: [
      { no: '01', path: 'typescript', label: 'TypeScript', icon: '🟦', blurb: 'Types, generics, interfaces, utility types, guards, decorators.', done: true },
      { no: '02', path: 'javascript', label: 'JavaScript', icon: '🟨', blurb: 'Core JS for architects: event loop, closures, async, prototypes, events.', done: true },
    ],
  },
  {
    title: 'Angular Core',
    topics: [
      { no: '03', path: 'components', label: 'Components', icon: '🧩', blurb: 'Standalone components, lifecycle, signal I/O, queries, content projection.', done: true },
      { no: '04', path: 'templates', label: 'Templates', icon: '📄', blurb: 'Bindings, control flow, @defer, @let, template refs.', done: true },
      { no: '05', path: 'directives', label: 'Directives', icon: '🎛️', blurb: 'Attribute, structural, custom, and host directives.', done: true },
      { no: '06', path: 'pipes', label: 'Pipes', icon: '🔧', blurb: 'Built-in & custom pipes, pure/impure, the async pipe.', done: true },
      { no: '07', path: 'signals', label: 'Signals', icon: '📶', blurb: 'signal, computed, effect, linkedSignal, resource.' },
      { no: '08', path: 'services-di', label: 'Services & DI', icon: '💉', blurb: 'Injectables, providers, tokens, inject(), injector hierarchy.', done: true },
      { no: '09', path: 'rxjs', label: 'RxJS', icon: '🔄', blurb: 'Observables, operators, subjects, subscription management.' },
    ],
  },
  {
    title: 'App Architecture',
    topics: [
      { no: '10', path: 'forms', label: 'Forms', icon: '📝', blurb: 'Template-driven & reactive forms, validation, typed forms.', done: true },
      { no: '11', path: 'routing', label: 'Routing', icon: '🧭', blurb: 'Routes, params, lazy loading, guards, resolvers.' },
      { no: '12', path: 'http-api', label: 'HTTP & API', icon: '🌐', blurb: 'HttpClient, interceptors, error handling, DTOs.' },
      { no: '13', path: 'state', label: 'State', icon: '🗃️', blurb: 'Signal-based store & state-sharing patterns.' },
      { no: '14', path: 'change-detection', label: 'Change Detection', icon: '⚡', blurb: 'Zones vs zoneless, OnPush, signals & CD.' },
    ],
  },
    {
    title: 'Angular Best practices',
    topics: [
      { no: 'BP', path: 'best-practices', label: 'Best Practices', icon: '✅', blurb: 'Style guide, security, a11y, error handling, loading & runtime performance.', done: true },
    ],
  },
  {
    title: 'Quality & Delivery',
    topics: [
      { no: '15', path: 'testing', label: 'Testing', icon: '🧪', blurb: 'vitest unit & component tests, TestBed, mocks.' },
      { no: '16', path: 'build-deploy', label: 'Build & Deploy', icon: '🚀', blurb: 'Environments, build config, nginx, Docker.' },
    ],
  },
    {
    title: 'Eng',
    topics: [
      { no: '17', path: 'BasicDefinition', label: 'Simple and Basic Definition', icon: '🧪', blurb: 'Very simple and basic definition, explanation .' } ],
  },
  {
    title: 'FE',
    topics: [
      { no: '18', path: 'FE', label: 'FE', icon: '🧪', blurb: 'FE and related concepts' } ],
  },
  {
    title: 'Projects',
    topics: [
      ...LOCAL_TOPICS,
      { no: '20', path: 'sz', label: 'sz', icon: '🚀', blurb: 'sz.' },
    ],
  },
  {
    title: 'My Notes',
    topics: [
      { no: '22', path: 'notes', label: 'Plans & raw notes', icon: '📒', blurb: 'Learning plans and unpolished study notes: TypeScript, JavaScript, Angular, CSS, DSA, testing, Docker.', done: true },
    ],
  }
];

/** Flat list of all topics, derived from the groups. */
export const TOPICS: Topic[] = TOPIC_GROUPS.flatMap((g) => g.topics);
