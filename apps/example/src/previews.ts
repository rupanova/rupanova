import type { Href } from 'expo-router';

export type Preview = { name: string; title: string; href: Href };

// One entry per registry item; /new-component adds to this list.
export const previews: Preview[] = [];
