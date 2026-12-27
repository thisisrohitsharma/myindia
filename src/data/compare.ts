import { petrolUrl, steps } from "./prices";
/* Only pairs where one source gives both figures, or the change. */
const TJ = "https://www.thestatesman.com/cities/delhi/delhi-records-lowest-november-average-aqi-in-nine-years-at-299-january-november-average-improves-to-179-1503668966.html", MT = "https://mobiletelco.in/mobile/india-smartphone-market-share-q3-2026/", AP = "https://www.androidpure.com/india-smartphone-shipments-q3-2026-idc/";
export const years: { en: string; hi: string; a: string; b: string; ch: string; url: string }[] = [
  { en: "Delhi air quality index, January to November average", hi: "दिल्ली का वायु गुणवत्ता सूचकांक, जनवरी-नवंबर औसत", a: "187", b: "179", ch: "Cleaner by 8 points", url: TJ },
  { en: "CBSE Class 12 pass rate", hi: "सीबीएसई 12वीं का पास प्रतिशत", a: "88.39%", b: "85.20%", ch: "Down 3.19 points", url: "https://www.thinkforeducation.com/news/cbse-12th-result-2026-declared-pass-percentage" },
  { en: "Renewable power capacity, November", hi: "नवीकरणीय बिजली क्षमता, नवंबर", a: "253.96 GW", b: "309.70 GW", ch: "Up about 22%", url: "https://www.thehansindia.com/business/year-ender-2026-india-crosses-300-gw-milestone-now-3rd-globally-in-overall-re-capacity-1155680" },
  { en: "Delhi air quality index, October average", hi: "दिल्ली का वायु गुणवत्ता सूचकांक, अक्टूबर औसत", a: "223", b: "166", ch: "Cleaner by 57 points", url: "https://www.handwrittennotes.store/current-affairs/state-pcs/november-2026" },
  { en: "Smartphones shipped, July to September (IDC)", hi: "स्मार्टफोन की खेप, जुलाई-सितंबर (IDC)", a: "Not given", b: "3.68 crore", ch: "Down 23.3%", url: MT },
  { en: "Average smartphone price, July to September (IDC)", hi: "स्मार्टफोन की औसत कीमत, जुलाई-सितंबर (IDC)", a: "Not given", b: "$371", ch: "Up 26.1%", url: AP },
];
export const inYear: { en: string; hi: string; a: string; b: string; ch: string; url: string }[] = [
  { en: "Household LPG, 14.2 kg, Delhi", hi: "घरेलू LPG, 14.2 किलो, दिल्ली", a: "₹853", b: "₹942 (December)", ch: "Up ₹89", url: steps[0].url },
  { en: "Petrol per litre, Delhi", hi: "पेट्रोल प्रति लीटर, दिल्ली", a: "₹94.77", b: "₹102.12 (since May)", ch: "Up ₹7.35", url: petrolUrl },
  { en: "Retail inflation", hi: "खुदरा महंगाई दर", a: "2.74%", b: "6.17% (November)", ch: "Up 3.43 points", url: "https://indiainflation.com/cpi/year/2026" },
  { en: "RBI repo rate", hi: "RBI रेपो दर", a: "5.25% (February)", b: "6.00% (4 December)", ch: "Up 0.75 points", url: "https://www.clearias.com/repo-rate-hike-2026/" },
  { en: "Rupees per US dollar", hi: "एक डॉलर के रुपये", a: "89.88", b: "92.35 (18 December)", ch: "Rupee weaker by 2.47", url: "https://www.crispidea.com/indian-stock-market-outlook-2027/" },
  { en: "UPI payments in the month", hi: "महीने के UPI भुगतान", a: "21.7 billion", b: "24.72 billion (November)", ch: "Up 3.02 billion", url: "https://www.capitalvia.com/insights/india-upi-transactions/" },
];
/* India's place in world rankings, from one page that gives this edition and the one before. */
export const ranksUrl = "https://www.bookofexams.in/notes/indices-and-reports-2026-india-rank/";
export const ranks: { en: string; hi: string; was: number; now: number; of: string }[] = [
  { en: "Sustainable Development Report", hi: "सतत विकास रिपोर्ट", was: 99, now: 94, of: "167" },
  { en: "Corruption Perceptions Index", hi: "भ्रष्टाचार बोध सूचकांक", was: 96, now: 91, of: "182" },
  { en: "Global Hunger Index", hi: "वैश्विक भूख सूचकांक", was: 102, now: 100, of: "122" },
  { en: "World Happiness Report", hi: "विश्व खुशहाली रिपोर्ट", was: 118, now: 116, of: "147" },
  { en: "Global Innovation Index", hi: "वैश्विक नवाचार सूचकांक", was: 38, now: 38, of: "139" },
  { en: "Global Gender Gap Index", hi: "वैश्विक लैंगिक अंतर सूचकांक", was: 131, now: 131, of: "145" },
  { en: "IMD World Competitiveness Ranking", hi: "IMD विश्व प्रतिस्पर्धा रैंकिंग", was: 41, now: 44, of: "70" },
  { en: "World Press Freedom Index", hi: "विश्व प्रेस स्वतंत्रता सूचकांक", was: 151, now: 157, of: "180" },
  { en: "Global Peace Index", hi: "वैश्विक शांति सूचकांक", was: 115, now: 127, of: "163" },
];
