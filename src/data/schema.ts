export type Sector = "P"|"E"|"S"|"C"|"D"|"W"|"L"|"Y"|"H"|"A"|"I"|"G"|"K"|"N";
export interface ArchiveEvent { id: string; month: number; day: number | null; time?: string; states: string[]; sector: Sector; major: boolean; title: string; hi: string; url: string; added: string; video?: string; detail?: string; detailHi?: string; detailUrl?: string; districts?: string[] }
export interface Leader { name: string; party: string; since: string; new: boolean }
export interface State { code: string; name: string; hi: string; slug: string; ut: boolean; cm?: Leader | null }
export interface Bill { name: string; what: string; introduced?: string; ls?: string; rs?: string; status: "Passed" | "Pending" | "Defeated" | "Lapsed"; session: string; url: string; note?: string }
export interface Trip { from: string; to: string; place: string; country: string; what: string; url: string }
export interface Series { label: string; unit: string; values: (number | null)[]; source: string; url: string }
export interface Ranking { slug: string; sectors?: string[]; title: string; note: string; columns: string[]; rows: (string | number)[][]; source: string; url: string }
