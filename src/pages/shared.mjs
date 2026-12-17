// Published figures used on the site. Each was checked against the linked page
// on 17 Dec 2026. They describe Nigeria's used-car import trade and its rules,
// not Lotsift's results.

export const URLS = {
  nairametrics: 'https://nairametrics.com/2026/12/08/nigeria-used-car-imports-on-track-to-recover-to-n1-trillion-annually/',
  businessday: 'https://businessday.ng/transport/article/fx-fears-rising-demand-fuel-nigerias-vehicle-import-surge/',
  legitDuty: 'https://www.legit.ng/business-economy/maritime/1717105-buying-a-car-fg-halves-import-duties-introduces-green-tax-suvs-luxury-vehicles/',
  legitRules: 'https://www.legit.ng/business-economy/industry/1725778-nigeria-car-import-rules-2026-cars-import-age-limit-lhd-rule-levies/',
  salvage: 'https://businessday.ng/interview/article/knowledge-deficits-dollar-scarcity-making-nigerians-lose-in-car-importation-amisu/'
};

export const STATS = [
  { figure: '₦972.96bn', text: 'of used cars imported into Nigeria in the first nine months of 2026, 95.3% more than in the same period of 2025, in Nairametrics\' analysis of National Bureau of Statistics data.', source: 'Nairametrics, Dec 2026', url: URLS.nairametrics },
  { figure: '58,870', text: 'vehicles handled at Nigerian ports in the first quarter of 2026, up from 35,262 a year earlier, according to the Nigerian Ports Authority.', source: 'BusinessDay, May 2026', url: URLS.businessday },
  { figure: '15% → 5%', text: 'cut in the levy on used vehicles announced in June 2026, alongside a new green surcharge of 2% on 2,000 to 3,999cc engines and 4% on 4,000cc and above.', source: 'Legit.ng, Jul 2026', url: URLS.legitDuty },
  { figure: '12 years', text: 'is the age limit for imported used cars, counted from the year of manufacture. Cars for normal registration generally have to be left-hand drive.', source: 'Legit.ng, Aug 2026', url: URLS.legitRules }
];

export const SALVAGE = {
  text: 'In a 2022 interview, a regional manager at a US-auction lounge operator in Nigeria said Nigerians favour damaged salvage vehicles because the cost of repair labour is cheap.',
  source: 'BusinessDay, Mar 2022', url: URLS.salvage
};

export const SOURCE_NOTE = 'These figures describe Nigeria\'s used-car import trade and its rules as reported in 2026. They are not results achieved by Lotsift, which has no customers yet.';
