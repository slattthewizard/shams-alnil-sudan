// Shams Al-Nil stock price list (December 2026).
// Base USD prices from the owner's list, +10% markup, converted at RATE SDG per USD.
export const RATE = 12600;
export const MARKUP = 1.1;
export const UPDATED = 'ديسمبر 2026';

export type Product = {
  slug: string;
  name: string;      // Arabic label
  model: string;     // Latin brand/model shown in bold
  spec?: string;     // short spec line
  category: 'inverter' | 'battery' | 'aio' | 'panel';
  baseUsd: number;   // owner's list price before markup
};

export const products: Product[] = [
  { slug: 'must-4k',             name: 'انفيرتر',           model: 'MUST 4K',      spec: 'هجين 4 كيلوواط',              category: 'inverter', baseUsd: 235 },
  { slug: 'must-pro-6k',         name: 'انفيرتر',           model: 'MUST PRO 6K',  spec: 'هجين 6 كيلوواط',              category: 'inverter', baseUsd: 350 },
  { slug: 'must-eco-6k',         name: 'انفيرتر',           model: 'MUST ECO 6K',  spec: 'هجين 6 كيلوواط',              category: 'inverter', baseUsd: 460 },
  { slug: 'must-10k',            name: 'انفيرتر',           model: 'MUST 10K',     spec: 'هجين 10 كيلوواط',             category: 'inverter', baseUsd: 650 },
  { slug: 'must-12k',            name: 'انفيرتر',           model: 'MUST 12K',     spec: 'هجين 12 كيلوواط',             category: 'inverter', baseUsd: 700 },
  { slug: 'crown-all-in-one',    name: 'منظومة أول إن ون',   model: 'CROWN',        spec: 'انفيرتر وبطارية في وحدة واحدة', category: 'aio',      baseUsd: 1500 },
  { slug: 'must-5k-48v-battery', name: 'بطارية ليثيوم',      model: 'MUST 5K',      spec: '48 فولت',                     category: 'battery',  baseUsd: 740 },
  { slug: 'crown-100ah-battery', name: 'بطارية ليثيوم',      model: 'CROWN 100Ah',  spec: '12.8 فولت',                   category: 'battery',  baseUsd: 175 },
  { slug: 'crown-10k-battery',   name: 'بطارية ليثيوم',      model: 'CROWN 10K',    spec: '10 كيلوواط ساعة',             category: 'battery',  baseUsd: 1500 },
  { slug: 'crown-15k-battery',   name: 'بطارية ليثيوم',      model: 'CROWN 15K',    spec: '15 كيلوواط ساعة',             category: 'battery',  baseUsd: 1750 },
  { slug: 'jinko-620w',          name: 'لوح شمسي',          model: 'JINKO 620W',   spec: '620 واط',                     category: 'panel',    baseUsd: 125 },
];

export const priceUsd = (p: Product) => Math.round(p.baseUsd * MARKUP * 10) / 10;
export const priceSdg = (p: Product) => Math.round(p.baseUsd * MARKUP * RATE);
export const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 1 });

export const categoryLabel: Record<Product['category'], string> = {
  inverter: 'انفيرتر',
  battery: 'بطارية ليثيوم',
  aio: 'انفيرتر + بطارية',
  panel: 'لوح شمسي',
};
