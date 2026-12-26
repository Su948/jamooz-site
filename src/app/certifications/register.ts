export const markets = ['All','Europe (CE/RoHS)','North America (FCC)','Japan & Korea (PSE/KC)','Middle East (SABER)']
export const directory = [
  ['802-ce','CE EMC Attestation · JMZ-802',1,'EMC · RXM221215050'],
  ['802-fcc','FCC Supplier Declaration · JMZ-802',2,'Part 15 · Unsigned copy'],
  ['801-rohs','RoHS Attestation · JMZ-801',1,'RoHS · XMTN1221209-60333A'],
  ['803-pse','PSE Certificate · JMZ-803',3,'PSE · HXT230411120136'],
  ['807-ce','CE EMC Certificate · JMZ-807',1,'EMC · HXT230911120418 · See accompanying report'],
  ['801-fcc','FCC Supplier Declaration · JMZ-801',2,'Part 15 · Unsigned copy'],
  ['803-emc','EMC Test Report · JMZ-803',1,'EN IEC 55014-1 / 55014-2 · HXT230411120135'],
  ['001-reach','REACH SVHC Test Report · JMZ-001',1,'SVHC screening · HXT250411120231'],
  ['kc','KC Documentation',3,'Korea · Confirm by configuration'],
  ['saber','SABER Documentation',4,'Saudi Arabia · Confirm by configuration'],
].map(([id,title,category,standards])=>({
  id:String(id),title:String(title),marketCategory:markets[Number(category)],standards:String(standards),
  imagePath:'/certificates/'+id+(String(id).includes('-')?'-preview':'')+'.webp'
}))
export const matrix = [
 ['Scalp & Hair Care','JMZ-901','','CE, FCC, RoHS','UN38.3, MSDS, IPX7 Waterproof','Brand Co-listing'],
 ['Neck & Shoulder','JMZ-729S, JMZ-706H, JMZ-R006, JMZ-801','Massage pillows and shoulder massagers only','CE, FCC, RoHS, UKCA','UN38.3, MSDS, Skin-Safe Fabric','Custom Adapter Approvals'],
 ['Eye & Body Compression','JMZ-908, JMZ-802, JMZ-818, JMZ-723','Massage waist belts only','CE, FCC, RoHS','UN38.3, MSDS, Thermal Cutoff','Regional Audits'],
 ['Facial Beauty Devices','JMZ-912, JMZ-916','Facial massagers only','CE, FCC, RoHS','UN38.3, MSDS, Metallic Head Safety','SGS / Intertek / TÜV Lab Coordination']
]
export const tests = [['battery.webp','Battery & Charging Safety Test'],['endurance.webp','Motor & Airbag Endurance'],['ipx7.webp','IPX7 Waterproof Sealing'],['aging.webp','100% Functional & Aging Inspection']]
export const tour = [['design','Product design'],['assembly','Assembly line'],['chamber','Temperature & humidity testing'],['showroom','Xiamen showroom'],['wall','Massage pillow collection'],['samples','Handheld devices'],['shelves','Product display']]
