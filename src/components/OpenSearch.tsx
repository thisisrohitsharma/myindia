"use client";
import { Icon } from "./icons"; import { L } from "./i18n";
export default function OpenSearch() { return <button className="find" onClick={() => dispatchEvent(new Event("open-search"))}><Icon d="search" /><span><L en="Search a state, date or topic" hi="राज्य, तारीख या विषय खोजें" /></span><kbd>/</kbd></button>; }
