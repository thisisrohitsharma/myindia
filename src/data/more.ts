import type { Ranking } from "./schema";
const W = "https://en.wikipedia.org/wiki/";
/* Tables added in the second round. `sectors` puts the table on those sector pages too. */
export const gsdp: [string, number, string][] = [["MH",49.39,"9%"],["TN",35.68,"15%"],["UP",30.8,"12%"],["KA",30.7,"7%"],["GJ",29.82,"12%"],["WB",20.32,"12%"],["RJ",19.89,"16.7%"],["AP",18.36,"14.3%"],["TS",18,"12%"],["MP",16.94,"13%"],["KL",14.27,"12%"],["HR",13.47,"11%"],["DL",13.27,"9.4%"],["BR",10.97,"22%"],["OD",9.88,"12%"],["PB",8.91,"10%"],["AS",7.42,"15%"],["CG",6.36,"12%"],["JH",5.56,"10%"],["UK",4.29,"13%"],["JK",2.88,"10%"],["HP",2.56,"10%"],["GA",1.39,"14%"],["TR",1.01,"12%"],["CH",.68,""],["ML",.67,"13%"],["SK",.57,"8%"],["MN",.55,"10%"],["PY",.52,"10%"],["AR",.48,"8%"],["NL",.45,"12%"],["MZ",.36,"6%"],["AN",.12,""]];
export const gsdpUrl = W + "List_of_Indian_states_and_union_territories_by_GDP";
export const tables: Ranking[] = [
  { slug: "ipos", sectors: ["E"], title: "Biggest IPOs", note: "Issue size and gain or loss on listing day. Trackers differ by a few points on gains.", columns: ["Company", "₹ crore", "Listing %"], rows: [["Jio Platforms", 30187.65, 26.68], ["National Stock Exchange", 22561.57, 1.85], ["SBI Funds Management", 9795.32, 6.23], ["Manipal Health", 9275.22, 13.04], ["Mahanadi Coalfields", 8997.52, -2.57], ["Zetwerk", 5012.33, -8.44], ["Indo-MIM", 3812.12, 52.94], ["Clean Max Enviro Energy", 3083.83, -17.62], ["Dhoot Transmission", 3066.89, 36.29], ["Fractal Analytics", 2833.94, -5.87]], source: "ipocentral.in", url: "https://ipocentral.in/biggest-ipos-of-2026/" },
  { slug: "startup-ipos", sectors: ["S"], title: "Startup IPOs", note: "The eight largest that the source lists, of 17 in the year.", columns: ["Company", "Listed", "₹ crore", "Listing %"], rows: [["Zetwerk", "23 October", 5012, 5.5], ["Fractal Analytics", "16 February", 2834, -2.7], ["LEAP India", "14 August", 2480, 4.3], ["Shadowfax", "28 January", 1907, -9.2], ["Amagi Media Labs", "21 January", 1789, -11.9], ["Shiprocket", "19 August", 1618, 35.1], ["RentoMojo", "17 September", 1256, 19.4], ["Moneyview", "1 October", 1092, 61.8]], source: "YourStory", url: "https://yourstory.com/2026/11/india-startup-ipos-2026" },
  { slug: "launches", sectors: ["C"], title: "Space launches", note: "Three by ISRO and one by Skyroot, a private company.", columns: ["Rocket", "Date", "Payload", "Result"], rows: [["PSLV-C62", "12 January", "EOS-N1", "Failed"], ["Vikram-1 (Skyroot)", "18 July", "First flight", "Success"], ["GSLV-F17", "4 September", "EOS-05", "Success"], ["GSLV-F18", "30 October", "NVS-03", "Success"]], source: "spacecraftindia.com", url: "https://spacecraftindia.com/isro-launch-schedule-2026/" },
  { slug: "cricket", sectors: ["G"], title: "India's cricket series", note: "Series scores with India's result first. The T20Is against Sri Lanka were still being played on 27 December.", columns: ["Opponent", "When", "Tests", "ODIs", "T20Is"], rows: [["Men: England, away", "July", "None", "Lost 1-2", "Lost 0-4"], ["Men: Afghanistan, home", "June", "Won 1-0", "Won 3-0", "None"], ["Men: West Indies, home", "September, October", "None", "Won 2-1", "Drawn 2-2"], ["Men: New Zealand, away", "To November", "Drawn 0-0", "Won 3-1", "Won 3-2"], ["Men: Sri Lanka, home", "December", "None", "Won 2-1", "Under way"], ["Women: Australia, away", "February, March", "Lost 0-1", "Lost 0-3", "Won 2-1"], ["Women: England, away", "May to July", "Won 1-0", "None", "Lost 1-2"]], source: "Wikipedia series pages", url: W + "Indian_cricket_team_in_New_Zealand_in_2026%E2%80%9327" },
  { slug: "champions", sectors: ["G"], title: "Champions", note: "Tournaments that finished in 2026 and whose winner a source confirms.", columns: ["Tournament", "Winner"], rows: [["Men's T20 World Cup", "India"], ["Indian Premier League", "Royal Challengers Bengaluru"], ["Women's Premier League", "Royal Challengers Bengaluru"], ["Ranji Trophy 2025-26", "Jammu and Kashmir"], ["Men's Under-19 Asia Cup", "India"], ["SAFF Women's Under-19 football", "India"], ["Asian Rifle and Pistol Championship", "India, overall"]], source: "Telangana Today, BankExamsToday, Cricscope", url: "https://telanganatoday.com/indias-men-cricket-review-2026-t20-world-cup-glory-under-19-titles-and-test-concerns" },
  { slug: "iifa", sectors: ["K"], title: "IIFA Awards", note: "Announced on 30 October. Dhurandhar won 12 in all.", columns: ["Award", "Winner"], rows: [["Best film", "Dhurandhar"], ["Best director", "Aditya Dhar, Dhurandhar"], ["Best actor", "Ranveer Singh, Dhurandhar"], ["Best actress", "Aneet Padda, Saiyaara"], ["Best international film", "Avatar: Fire & Ash"], ["Best web series", "The Ba***ds of Bollywood"]], source: "Bollywood Hungama, india.com", url: "https://www.bollywoodhungama.com/news/bollywood/iifa-2026-winners-dhurandhar-dominates-with-best-film-best-director-best-actor-the-bads-of-bollywood-wins-best-web-series/" },
  { slug: "reels", sectors: ["K"], title: "Songs that filled Instagram reels", note: "Ten songs picked by IANS at the end of the year. The list is not ranked.", columns: ["Song", "Known for"], rows: [["Shararat", "Dhurandhar films; a much-copied hook step"], ["Jaiye Sajana", "Dhurandhar films; romantic edits"], ["Aari Aari", "Dhurandhar films"], ["Gehra Hua", "Dhurandhar films"], ["Lutt Le Gaya", "Dhurandhar films"], ["Bairan", "Banjaare; breakup edits"], ["Sheesha", "A 2024 song that came back"], ["Arz Kiya Hai", "Anuv Jain; romantic montages"], ["Dooron Dooron", "Paresh Pahuja; nostalgic montages"], ["Khat", "Navjot Ahuja; couple reels"]], source: "IANS via NationPress", url: "https://www.nationpress.com/entertainment/2026s-top-reel-songs-shararat-to-bairan" },
  { slug: "exams", sectors: ["Y"], title: "Exam and result dates", note: "NEET-UG was cancelled on 12 May over a suspected leak. UPSC dates are from an exam calendar published in February; no result was found.", columns: ["Exam", "Held", "Result"], rows: [["CBSE Class 10", "", "15 April"], ["CBSE Class 12", "", "13 May"], ["Odisha Class 12", "", "20 May"], ["JEE Advanced", "17 May", "1 June"], ["CUET-UG", "11 to 31 May", "23 June"], ["NEET-UG", "3 May", "Cancelled"], ["UPSC civil services prelims", "24 May, scheduled", ""], ["UPSC civil services mains", "From 21 August, scheduled", ""]], source: "Careers360, IndiaResults, Merishiksha", url: "https://blog.indiaresults.com/news/upcoming-results/" },
  { slug: "ev-makers", sectors: ["E", "N"], title: "Electric car makers", note: "Cars registered from January to October.", columns: ["Maker", "Cars", "Share %"], rows: [["Tata Motors", 113668, 40.28], ["Mahindra", 63044, 22.34], ["MG Motor", 54310, 19.24], ["Maruti Suzuki", 12011, 4.26]], source: "Vahan via Flash Finance", url: "https://flashfinance.news/vahan/reports/electric-car-sales-october-2026" },
];
export const fuel: Ranking = { slug: "fuel", title: "Petrol and diesel, ₹ per litre", note: "Prices rose in steps during May and have not moved since 1 June. The middle figure is the rate after the first rise.", columns: ["City", "Petrol, to April", "Petrol, first rise", "Petrol, from June", "Diesel, to April", "Diesel, first rise", "Diesel, from June"], rows: [["Delhi", 94.77, 97.77, 102.12, 87.67, 90.67, 95.2], ["Mumbai", 103.54, 106.68, 111.21, 90.03, 93.14, 97.83], ["Kolkata", 105.41, 108.74, 113.51, 91.76, 95.13, 99.82], ["Chennai", 100.8, 103.67, 107.76, 92.34, 95.25, 99.55]], source: "DriveSpark; latest from asktotalk.com", url: "https://www.drivespark.com/four-wheelers/2026/petrol-diesel-price-hiked-by-rs-3-per-litre-check-prices-in-delhi-mumbai-bengaluru-chennai-085007.html" };
export const budget = {
  url: "https://tradebrains.in/money/union-budget-2026-27-which-ministry-received-the-highest-allocation-a-detailed-breakdown/", totals: "https://currentaffairs.adda247.com/?p=62767", slabs: "https://amp.scroll.in/latest/1090413/scroll_in",
  key: [["Total spending", "₹53.5 lakh crore"], ["Net tax receipts", "₹28.7 lakh crore"], ["Capital spending", "₹12.2 lakh crore"], ["Gross borrowing", "₹17.2 lakh crore"], ["Fiscal deficit", "4.3% of GDP"], ["Debt", "55.6% of GDP"]],
  min: [["Defence", 784678], ["Road transport and highways", 309875], ["Railways", 281377], ["Home affairs", 255234], ["Education", 139289], ["Health", 106530]] as [string, number][],
};
const N = "https://northeastindiafestivals.com/festival-dates-2026", G = "https://goatourism.gov.in/wp-content/uploads/2018/12/State-Festivals_2026.pdf", C = "https://odac24.in/blog/festivals-in-chandigarh";
/* sort key MMDD | date text | name | states | usual = date is the customary one, not confirmed for 2026 */
export const festivals = `0110|10 to 12 January|Torgya|AR|
0116|16 to 18 January|Joonbeel Mela|AS|u
0201|1 to 6 February|Reh|AR|u
0214|14 to 17 February|Goa Carnival|GA|
0215|15 February|Tamladu|AR|u
0217|17 to 19 February|Qila Raipur rural games|PB|
0218|18 to 20 February|Losar|AR|
0225|25 February to 1 March|Sekrenyi|NL|u
0226|26 February|Nyokum Yullo|AR|u
0305|5 to 18 March|Shigmo|GA|
0309|9 March|Chapchar Kut|MZ|
0320|20 to 23 March|Myoko|AR|
0401|1 to 6 April|Aoleang Monyu|NL|
0405|5 April|Mopin|AR|u
0414|14 April|Baisakhi|PB/CH|
0414|14 to 16 April|Sangken|AR|u
0414|14 to 20 April|Bohag Bihu|AS|
0501|1 May|Moatsü Mong|NL|
0531|31 May|Saga Dawa|SK|u
0622|22 to 26 June|Ambubachi Mela|AS|u
0624|24 June|São João|GA|
0705|5 to 7 July|Dree|AR|u
0715|Mid-July|Behdienkhlam|ML|u
0716|16 to 24 July|Kang Chingba|MN|
0724|24 to 30 July|Kharchi Puja|TR|u
0827|27 August|Pang Lhabsol|SK|u
0901|1 to 5 September|Solung|AR|u
0915|15 to 16 September|Ganesh Chaturthi|GA|
0924|24 to 27 September|Ziro Festival of Music|AR|
1020|20 October|Dussehra|IN|
1112|12 to 14 November|Wangala|ML|
1115|Mid-November|Nongkrem|ML|u
1120|20 to 22 November|Chandigarh Carnival|CH|
1120|20 to 21 November|Shillong Cherry Blossom Festival|ML|
1121|21 to 30 November|Sangai Festival|MN|u
1121|21 to 25 November|Chalo Loku|AR|u
1124|24 November|Guru Nanak Jayanti|PB/CH|
1127|27 November to 6 December|National Crafts Mela|CH|
1201|1 to 10 December|Hornbill Festival|NL|
1204|4 to 6 December|Chandigarh Literature Festival|CH|
1211|11 to 13 December|Falcon Festival|AS|
1215|December|Losoong|SK|u
1219|19 to 21 December|Judima|AS|`.split("\n").map(l => { const [k, date, name, s, u] = l.split("|"); const st = s.split("/"); const url = name === "Ganesh Chaturthi" || name === "Dussehra" ? "https://www.resortrio.com/upcoming-festivals-in-goa-september-to-december/" : name.startsWith("São") ? "https://todayfestival.com/goa-festivals-2026/" : name === "Baisakhi" ? "https://www.thiyagi.com/holiday/indian-holiday/punjab-holidays" : name.startsWith("Qila") ? W + "Qila_Raipur_Sports_Festival" : name.includes("Literature") ? "https://chandigarhbytes.com/upcoming-events-in-chandigarh-december-2026/" : st[0] === "GA" ? G : st.includes("CH") ? C : N; return { m: +k.slice(0, 2), date, name, states: st, usual: u === "u", url }; });
