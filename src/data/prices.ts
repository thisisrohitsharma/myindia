import type { Series } from "./schema";
const n = null;
export const cpi: Series = { label: "Retail inflation (CPI)", unit: "%", values: [2.74,3.21,3.4,3.48,3.93,4.38,4.45,4.83,5.54,6.09,6.17,n], source: "MoSPI via indiainflation.com", url: "https://indiainflation.com/cpi/year/2026" };
export const upi: Series = { label: "UPI payments", unit: " bn", values: [21.7,20.39,22.64,22.35,23.2,22.72,23.66,24.51,24.07,25.47,24.72,n], source: "NPCI via CapitalVia", url: "https://www.capitalvia.com/insights/india-upi-transactions/" };
export const upiValue: Series = { label: "UPI value", unit: " lakh cr", values: [28.33,26.84,29.53,29.03,29.9,28.92,29.88,29.82,29.37,31.53,31.13,n], source: upi.source, url: upi.url };
export const nifty: Series = { label: "Nifty 50, change in the month", unit: "%", values: [-3.1,-0.6,-11.3,7.5,-1.9,1.4,2.2,-1.2,-6.1,1.9,13.4,-0.9], source: "chartmine.ai", url: "https://chartmine.ai/seasonality/nifty-50/" };
export const goldHigh: Series = { label: "Gold 24K, month's high", unit: "", values: [180986,162132,169220,155208,165478,152506,145785,160074,152254,151096,147118,134206], source: "allindiabullion.com", url: "https://allindiabullion.com/gold-rate-history/2026" };
export const goldLow: Series = { ...goldHigh, label: "Gold 24K, month's low", values: [136943,153762,144439,150201,150607,144293,141683,142696,148928,144185,126214,127916] };
export const niftyClose: Record<string, number> = { "2026-01-02": 26328.55, "2026-10-08": 22231.8, "2026-10-09": 22520.45, "2026-10-13": 22721.95, "2026-10-15": 22997.35, "2026-11-02": 23440.8, "2026-11-03": 23810.85, "2026-11-05": 24536.6, "2026-11-06": 25030.35, "2026-11-19": 25514.3, "2026-11-20": 25800.6, "2026-11-30": 26150.55, "2026-12-01": 25893.25 };
export const niftyCloseUrl = "https://www.strike.money/indices/nifty-50";
export const steps = [
  { title: "Household LPG, 14.2 kg, Delhi", rows: [["1 January", "₹853"], ["7 March", "₹913"], ["7 June", "₹942"], ["December", "₹942"]], url: "https://www.goodreturns.in/news/lpg-gas-cylinder-new-rules-december-1-lpg-prices-png-subsidy-ekyc-rules-indane-gas-hp-gas-bharat-gas-1550627.html" },
  { title: "Household LPG by city, December", rows: [["Delhi", "₹942"], ["Mumbai", "₹941.50"], ["Kolkata", "₹968"], ["Chennai", "₹957.50"]], url: "https://www.goodreturns.in/news/lpg-gas-cylinder-new-rules-december-1-lpg-prices-png-subsidy-ekyc-rules-indane-gas-hp-gas-bharat-gas-1550627.html" },
  { title: "RBI repo rate", rows: [["February", "5.25%"], ["October", "5.50%"], ["4 December", "6.00%"]], url: "https://www.clearias.com/repo-rate-hike-2026/" },
  { title: "Rupees per US dollar", rows: [["1 January", "89.96"], ["May, record low", "96.96"], ["1 December", "91.88"], ["18 December", "92.31"]], url: "https://telanganatoday.com/rupee-stages-sharp-recovery-in-2026-after-hitting-record-low-gains-support-from-foreign-inflows-and-india-us-trade-deal" },
  { title: "Silver per kg on MCX", rows: [["1 January", "₹2,35,998"], ["29 January, record", "₹4,20,048"], ["22 December", "₹1,46,260"]], url: "https://www.zoomnews.in/en/news-detail/gold-and-silver-prices-witness-massive-crash-as-2026-proves-tough-for-the-investors.html" },
];
export const ev: Series = { label: "Electric cars sold", unit: "", values: [21568,16300,25502,25984,28416,33640,34717,32587,n,35931,32919,n], source: "Vahan via Autocar India; October and November via Flash Finance", url: "https://www.autocarindia.com/car-news/annual-ev-sales-cross-3-lakh-mark-for-the-first-time-in-2026-441297" };
export const petrolDelhi = (m: number) => m < 5 ? "₹94.77" : m === 5 ? "₹94.77 to ₹102.12" : "₹102.12";
export const petrolUrl = "https://asktotalk.com/petrol-price-today/";
export const food = [["Onion, November", "+117.87%"], ["Garlic, November", "+65.84%"], ["Tomato, November", "-19.23%"], ["Potato, November", "-16.73%"], ["All food, November", "+9.04%"], ["All food, October", "+8.94%"]];
export const foodUrl = "https://teamleaseregtech.com/updates/article/62157/mospi-consumer-price-index-cpi-and-retail-inflation-for-november-2026/";
