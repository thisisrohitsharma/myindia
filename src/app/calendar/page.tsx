import { Legend, YearGrid } from "@/components/Calendar"; import { DatePicker } from "@/components/DayNav"; import { T } from "@/components/i18n";
export const metadata = { title: "Calendar" };
export default function P() { return <div className="w"><div className="hd"><h1><T k="calendar" /></h1><DatePicker /></div><YearGrid /><Legend /><p className="mut sm" style={{ marginTop: 14 }}>28 to 31 December had not happened when this archive was last updated.</p></div>; }
