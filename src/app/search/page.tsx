import Explorer from "@/components/Explorer"; import { T } from "@/components/i18n"; export const metadata = { title: "Search" };
export default function P() { return <div className="w"><h1><T k="search" /></h1><Explorer /></div>; }
