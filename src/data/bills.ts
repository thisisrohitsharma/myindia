import type { Bill } from "./schema";
const B = "https://prsindia.org/sessiontrack/budget-session-2026/session-wrap", M = "https://prsindia.org/sessiontrack/monsoon-session-2026/plan-performance", W = "https://ddnews.gov.in/en/parliaments-winter-session-to-be-held-from-december-21-to-30/", L = "https://www.etvbharat.com/en/bharat/live-blog--parliament-winter-session-2026-live-updates-december-23-lok-sabha-rajya-sabha-india-us-trade-deal-nct-bill-fcra-bill-corporate-laws-amendment-bill-narendra-modi-rahul-gandhi-kiren-rijiju-enn26122300507";
const b = (name: string, what: string, status: Bill["status"] = "Passed", introduced?: string, note?: string): Bill => ({ name, what, status, introduced, note, session: "Budget", url: B });
const m = (name: string, what: string, introduced: string, ls?: string, rs?: string, status: Bill["status"] = "Passed"): Bill => ({ name, what, introduced, ls, rs, status, session: "Monsoon", url: M });
export const bills: Bill[] = [
  b("Finance Bill, 2026", "Puts the 2026-27 tax proposals into law."),
  b("Jan Vishwas (Amendment of Provisions) Bill, 2026", "Removes or eases criminal penalties across 80 central laws."),
  b("Insolvency and Bankruptcy Code (Amendment) Bill, 2025", "Covers cross-border and group insolvency and lets creditors start the process."),
  b("Transgender Persons (Protection of Rights) Amendment Bill, 2026", "Narrows the legal definition and makes a medical board's recommendation necessary for a certificate."),
  b("Central Armed Police Forces (General Administration) Bill, 2026", "Sets aside a share of senior CAPF posts for IPS officers."),
  b("Andhra Pradesh Reorganisation (Amendment) Bill, 2026", "Names Amaravati as the state capital."),
  b("Industrial Relations Code (Amendment) Bill, 2026", "Makes clear that three older labour laws are repealed."),
  b("Appropriation Bills, 2026 (two)", "Authorise extra spending for 2025-26 and spending for 2026-27."),
  b("Constitution (131st Amendment) Bill, 2026", "First attempt at delimitation and women's reservation. It fell short of a two-thirds majority on 17 April.", "Defeated", "2026-04-16"),
  b("Delimitation Bill, 2026", "Tied to the 131st Amendment and dropped with it.", "Lapsed", "2026-04-16"),
  b("Corporate Laws (Amendment) Bill, 2026", "Decriminalises procedural defaults under company law. Sent to a Joint Committee.", "Pending", "2026-03-23"),
  b("Foreign Contribution (Regulation) Amendment Bill, 2026", "Deals with assets of groups whose foreign funding registration ends. Sent to a Joint Committee.", "Pending", "2026-03-25"),
  m("Supreme Court (Number of Judges) Amendment Bill", "Changes the number of Supreme Court judges and replaces an ordinance.", "2026-07-20", "2026-08-03", "2026-08-05"),
  m("Prevention of Insults to National Honour (Amendment) Bill", "Amends the law on respect for national symbols. Often called the Vande Mataram Bill.", "2026-07-24", "2026-07-30", "2026-07-29"),
  m("Public Examinations (Prevention of Unfair Means) Amendment Bill", "The Anti Paper Leak Bill, brought after the NEET protests.", "2026-07-27", "2026-07-29", "2026-07-30"),
  m("MSME Development (Amendment) Bill", "Amends the law for small and medium businesses.", "2026-07-28", "2026-08-07", "2026-08-03"),
  m("Registration of Births and Deaths (Amendment) Bill", "Amends birth and death registration rules.", "2026-07-29", "2026-07-31", "2026-08-04"),
  m("Bankers' Books Evidence Bill", "Sets rules for using bank records as evidence.", "2026-08-03", "2026-08-05", "2026-08-10"),
  m("Taxation and Other Laws (Amendment) Bill", "Amends income tax law and replaces an ordinance.", "2026-08-04", "2026-08-06", "2026-08-10"),
  m("Appropriation (No. 3) Bill", "Covers excess grants for 2022-23.", "2026-08-04", "2026-08-04", "2026-08-06"),
  m("Tribunals Reforms Bill", "Reforms how tribunals are run.", "2026-08-10", "2026-08-10", "2026-08-11"),
  m("Kerala (Alteration of Name) Bill", "Renames Kerala as Keralam.", "2026-08-10", "2026-08-11", "2026-08-12"),
  m("National Co-operative Development Corporation (Amendment) Bill", "Amends the law governing the co-operative lender.", "2026-08-10", "2026-08-11", "2026-08-12"),
  m("Mines and Minerals (Development and Regulation) Amendment Bill", "Amends mining law.", "2026-08-10", "2026-08-12", "2026-08-13"),
  m("Indian Statistical Institute Bill", "Introduced and not yet passed when the session ended.", "2026-08-03", undefined, undefined, "Pending"),
  { name: "Constitution (132nd Amendment) Bill, 2026", what: "Expands seats and enables one-third reservation for women. It became the 107th Amendment on 12 December.", ls: "2026-12-01", rs: "2026-12-03", status: "Passed", session: "Special sitting", url: W },
  { name: "Delimitation (Second) Bill, 2026", what: "Redraws constituencies. The Lok Sabha passed it 363 to 166.", ls: "2026-12-01", rs: "2026-12-03", status: "Passed", session: "Special sitting", url: "https://www.dnpindia.in/nation/winter-session-of-parliament-2026-dates-duration-christmas/623137/" },
  { name: "Union Territories Laws (Amendment) Second Bill, 2026", what: "Extends the changes to union territories.", ls: "2026-12-01", rs: "2026-12-03", status: "Passed", session: "Special sitting", url: W },
  { name: "National Capital Territory of Delhi Laws Amendment Bill, 2026", what: "Protects unauthorised structures in Delhi until 2030.", status: "Passed", session: "Winter", url: L, note: "Reported as passed on 23 December" },
  { name: "GST amendment Bills, 2026 (three)", what: "Change central, integrated and union territory GST law. Taken up in the Rajya Sabha on 28 December; the outcome is not recorded here.", introduced: "2026-12-21", status: "Pending", session: "Winter", url: L },
  { name: "Railways (Amendment) Bill, 2026", what: "Raises penalties for offences on trains and sets rules for high-speed rail. Passed by the Rajya Sabha on 28 December; the Lok Sabha stage is not recorded here.", introduced: "2026-12-28", rs: "2026-12-28", status: "Pending", session: "Winter", url: "https://www.deccanherald.com/india/parliament-winter-session-live-updates-rss-coined-the-term-vanvasi-rahul-gandhis-remark-triggers-uproar-in-lok-sabha-4269547" },
  { name: "National Anti Doping (Amendment) Bill, 2026", what: "Raises penalties for doping offences. Reported as passed by the Rajya Sabha on 23 December and by the Lok Sabha on 29 December. The President's assent is not recorded here.", rs: "2026-12-23", ls: "2026-12-29", status: "Passed", session: "Winter", url: L },
];
/* Recorded votes that a source gives. No count was found for the other bills. */
export const votes = [
  { bill: "Constitution (131st Amendment) Bill", house: "Lok Sabha", date: "2026-04-17", yes: 298, no: 230, result: "Failed" },
  { bill: "Constitution (132nd Amendment) Bill", house: "Lok Sabha", date: "2026-12-01", yes: 363, no: 166, result: "Passed" },
  { bill: "Constitution (132nd Amendment) Bill", house: "Rajya Sabha", date: "2026-12-03", yes: 177, no: 65, result: "Passed" },
];
export const votesUrl = "https://delimitation.in/delimitation-bill-vote-count/";
