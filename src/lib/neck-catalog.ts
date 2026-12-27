import { jmz729s, jmz801, jmzCspl002 } from '@/lib/preview-products/new-products';
import { jmz807p, jmz706w, jmz706h } from '@/lib/preview-products/planned-products';
import { jmzCspl003 } from '@/lib/october-products';
import { jmzCspl005 } from '@/lib/preview-products/november-products';
import { jmzR006Gallery, jmzR006Specs } from '@/lib/preview-products/jmz-r006';

export const neckModels = [
  { slug:'jmz-r006', model:'JMZ-R006', name:'3D Kneading Neck & Shoulder Massager', gallery:jmzR006Gallery, badges:['3D Kneading','Heating','Type-C'], priceRange:'US$20.90–22.50 / pc', specs:jmzR006Specs, customPricing:false },
  jmz729s, jmz807p, jmz706h, jmz706w, jmz801, jmzCspl002, jmzCspl003, jmzCspl005,
];

export const price = (p: typeof neckModels[number]) =>
  p.customPricing || !p.priceRange ? "Custom quote" : p.priceRange;
