import type { Trip } from "./schema";
const W = "https://en.wikipedia.org/wiki/List_of_international_prime_ministerial_trips_made_by_Narendra_Modi";
const t = (from: string, to: string, country: string, place: string, what: string, url = W): Trip => ({ from: "2026-" + from, to: "2026-" + to, country, place, what, url });
export const trips: Trip[] = [
  t("02-07","02-08","Malaysia","Kuala Lumpur, Putrajaya","Official visit"),
  t("02-25","02-26","Israel","Tel Aviv, Jerusalem","Official visit"),
  t("05-15","05-15","UAE","Abu Dhabi","Stop-over and delegation talks"),
  t("05-15","05-17","Netherlands","Amsterdam, The Hague","Official visit"),
  t("05-17","05-18","Sweden","Gothenburg","Official visit"),
  t("05-18","05-19","Norway","Oslo","Third India-Nordic summit. The first visit by an Indian PM since 1983"),
  t("05-19","05-20","Italy","Rome","Official visit"),
  t("06-13","06-14","France","Nice","Official visit"),
  t("06-14","06-16","Slovakia","Bratislava","Official visit, the first by an Indian PM"),
  t("06-16","06-18","France","Évian-les-Bains, Paris","G7 summit"),
  t("06-27","06-29","Seychelles","Victoria","State visit, guest of honour at the 50th National Day"),
  t("07-06","07-08","Indonesia","Jakarta, Yogyakarta","State visit"),
  t("07-08","07-10","Australia","Melbourne","Official visit. Defence and uranium agreements were signed","https://www.abc.net.au/news/2026-07-09/narendra-modi-arrives-in-melbourne/106894868"),
  t("07-10","07-11","New Zealand","Auckland","Official visit"),
  t("08-29","08-30","Uzbekistan","Tashkent","State visit"),
  t("08-31","09-01","Kyrgyzstan","Bishkek","SCO summit and World Nomad Games opening"),
  t("11-16","11-18","Philippines","Metro Manila","ASEAN-India, East Asia and Quad summits"),
  t("12-10","12-11","Czech Republic","Prague","Working visit, the first by an Indian PM","https://kalingatv.com/world/pm-modi-four-nation-tour-december-2026/"),
  t("12-11","12-12","Canada","Toronto, Ottawa","Working visit and trade talks","https://www.narendramodi.in/internationalmainhtml"),
  t("12-13","12-15","United States","Miami","G20 summit. Interim trade agreement signed on 14 December","https://www.bbc.com/news/articles/cm62pex2d7q0o"),
  t("12-16","12-17","Belgium","Brussels","Working visit. India-EU trade deal signed on 16 December","https://www.dw.com/en/european-union-and-india-sign-landmark-trade-deal/live-80235556"),
];
export const domestic: Trip[] = [
  t("01-17","01-17","West Bengal","Malda","Flagged off the first Vande Bharat sleeper","https://indianexpress.com/article/india/vande-bharat-sleeper-amrit-bharat-express-pm-modi-flags-off-7-new-trains-west-bengal-malda-10477730/"),
  t("01-27","01-27","Delhi","New Delhi","India-EU summit","https://www.bbc.com/news/articles/crrnee01r9jo"),
  t("02-16","02-20","Delhi","Bharat Mandapam","AI Impact Summit","https://www.bbc.com/news/articles/ceqvjgrvpn3o"),
  t("03-28","03-28","Uttar Pradesh","Jewar","Opened Noida International Airport","https://www.thehindu.com/news/national/uttar-pradesh/noida-international-airport-pm-modi-inauguration/article70795653.ece"),
  t("06-05","06-05","Gujarat","Surat","On the official schedule for projects of about ₹18,800 crore","https://www.pmindia.gov.in/en/news_updates/pm-to-visit-surat-and-daman-on-5th-june/"),
  t("06-05","06-05","Dadra and Nagar Haveli and Daman and Diu","Daman","Opened an airport terminal and the NAMO Hospital","https://thenewsmill.com/2026/06/pm-modi-inaugurates-projects-worth-%E2%82%B91340-crore-and-lays-foundation-for-%E2%82%B91630-crore-in-daman/"),
  t("08-01","08-01","Andhra Pradesh","Bhogapuram","Opened Alluri Sitarama Raju International Airport","https://ddnews.gov.in/en/pm-modi-inaugurates-alluri-sitarama-raju-international-airport-at-bhogapuram-in-andhra-pradesh/"),
  t("09-12","09-13","Delhi","Bharat Mandapam","Hosted the BRICS summit","https://www.aljazeera.com/news/2026/9/13/brics-summit-2026-what-are-the-key-takeaways"),
];
