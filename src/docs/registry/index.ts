import { actions } from './actions';
import { data } from './data';
import { display } from './display';
import { forms } from './forms';
import { overlays } from './overlays';
import type { ComponentDoc } from './types';

/** Every component page, nav item and table of contents is generated from this list. */
export const registry: ComponentDoc[] = [...actions, ...forms, ...overlays, ...display, ...data];

export const categories = [
  'Actions',
  'Forms',
  'Overlays',
  'Navigation',
  'Display',
  'Data',
] as const;

export const foundations = [
  { slug: 'colors', name: 'Colors' },
  { slug: 'typography', name: 'Typography' },
  { slug: 'spacing', name: 'Spacing and radius' },
  { slug: 'elevation', name: 'Elevation' },
  { slug: 'motion', name: 'Motion' },
];

export const navSections = [
  { title: 'Start', links: [{ href: '/docs', label: 'Introduction' }] },
  {
    title: 'Foundations',
    links: foundations.map((page) => ({
      href: `/docs/foundations/${page.slug}`,
      label: page.name,
    })),
  },
  ...categories.map((category) => ({
    title: category,
    links: registry
      .filter((doc) => doc.category === category)
      .map((doc) => ({ href: `/docs/components/${doc.slug}`, label: doc.name })),
  })),
];

export type { ComponentDoc };
