/** Products Antek Automation builds and runs. Single source for the About page and JSON-LD; wording must match the product sites. */
export interface Product {
  name: string;
  url: string;
  description: string;
}

export const products: Product[] = [
  { name: 'MaeDay', url: 'https://propertymanagementafterhoursansweringservice.com', description: 'After-hours AI answering service for US property managers' },
  { name: 'Call Maren', url: 'https://callmaren.com', description: 'After-hours legal intake for US law firms' },
  { name: 'CallsBooked', url: 'https://callsbooked.co.uk', description: 'Missed-call answering and booking for UK trades' },
  { name: 'Building Sauce', url: 'https://buildingsauce.com', description: 'Weekly leads for contractors' },
  { name: 'JobsLocked', url: 'https://jobslocked.com', description: 'Missed-call answering and booking for US contractors' },
];

/** Organization nodes for the "subOrganization" property of the Antek Automation Organization. */
export const productOrganizations = products.map((p) => ({
  '@type': 'Organization',
  name: p.name,
  url: p.url,
  description: p.description,
}));
