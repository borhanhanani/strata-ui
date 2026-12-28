import type { ComponentType } from 'react';

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface ComponentDoc {
  slug: string;
  name: string;
  category: 'Actions' | 'Forms' | 'Overlays' | 'Display' | 'Data' | 'Navigation';
  summary: string;
  preview: ComponentType;
  variants?: { title: string; Demo: ComponentType }[];
  usage: string;
  props: PropDoc[];
  dos: string[];
  donts: string[];
  keyboard: [keys: string, action: string][];
  aria: string[];
}
