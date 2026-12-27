import { events, states } from "."; import type { ArchiveEvent } from "./schema"; import { districtSlug } from "./labels";
export interface District { code: string; state: string; stateSlug: string; name: string; slug: string; items: ArchiveEvent[] }
const m = new Map<string, ArchiveEvent[]>(); events.forEach(e => e.districts?.forEach(d => m.set(d, [...(m.get(d) ?? []), e])));
export const districts: District[] = [...m].map(([k, items]) => { const code = k.slice(0, 2), name = k.slice(3), s = states.find(x => x.code === code)!; return { code, state: s.name, stateSlug: s.slug, name, slug: districtSlug(name), items }; }).sort((a, b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name));
