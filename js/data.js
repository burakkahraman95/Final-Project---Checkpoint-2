const coffees = [
  { id:1, name:"Yirgacheffe Natural", country:"Ethiopia", region:"Yirgacheffe", variety:"Heirloom", processingMethod:"Natural", flavorNotes:["fruity","floral","blueberry"], aroma:8.67, flavor:8.83, aftertaste:8.67, acidity:8.75, body:8.50, balance:8.42, totalScore:90.58, lat:6.13, lng:38.20 },
  { id:2, name:"Sidamo Washed", country:"Ethiopia", region:"Sidama", variety:"Heirloom", processingMethod:"Washed", flavorNotes:["floral","citrus","tea-like"], aroma:8.42, flavor:8.58, aftertaste:8.25, acidity:8.67, body:8.17, balance:8.33, totalScore:89.92, lat:6.13, lng:38.20 },
  { id:3, name:"Antigua SHB", country:"Guatemala", region:"Antigua", variety:"Bourbon", processingMethod:"Washed", flavorNotes:["chocolate","nutty","caramel"], aroma:8.33, flavor:8.42, aftertaste:8.17, acidity:8.25, body:8.58, balance:8.42, totalScore:88.83, lat:14.64, lng:-90.51 },
  { id:4, name:"Huila Single Origin", country:"Colombia", region:"Huila", variety:"Caturra", processingMethod:"Washed", flavorNotes:["caramel","red apple","citrus"], aroma:8.58, flavor:8.75, aftertaste:8.42, acidity:8.83, body:8.25, balance:8.50, totalScore:90.17, lat:4.71, lng:-74.07 },
  { id:5, name:"Nariño Premium", country:"Colombia", region:"Nariño", variety:"Typica", processingMethod:"Washed", flavorNotes:["sweet","citrus","honey"], aroma:8.50, flavor:8.67, aftertaste:8.33, acidity:8.75, body:8.33, balance:8.58, totalScore:89.75, lat:4.71, lng:-74.07 },
  { id:6, name:"Tarrazu Honey", country:"Costa Rica", region:"Tarrazu", variety:"Catuai", processingMethod:"Honey", flavorNotes:["honey","peach","vanilla"], aroma:8.33, flavor:8.50, aftertaste:8.33, acidity:8.42, body:8.58, balance:8.25, totalScore:89.25, lat:9.75, lng:-83.75 },
  { id:7, name:"Mandheling Wet-Hulled", country:"Indonesia", region:"Sumatra", variety:"Typica", processingMethod:"Wet-Hulled", flavorNotes:["earthy","dark chocolate","cedar"], aroma:8.17, flavor:8.25, aftertaste:8.00, acidity:7.83, body:8.83, balance:8.17, totalScore:88.00, lat:-0.79, lng:113.92 },
  { id:8, name:"Blue Mountain No.1", country:"Jamaica", region:"Blue Mountains", variety:"Typica", processingMethod:"Washed", flavorNotes:["mild","sweet","clean"], aroma:8.25, flavor:8.33, aftertaste:8.17, acidity:8.25, body:8.42, balance:8.50, totalScore:88.67, lat:18.11, lng:-77.30 },
  { id:9, name:"Kona Extra Fancy", country:"USA", region:"Hawaii", variety:"Typica", processingMethod:"Washed", flavorNotes:["nutty","caramel","mild citrus"], aroma:8.17, flavor:8.25, aftertaste:8.08, acidity:8.17, body:8.33, balance:8.25, totalScore:87.92, lat:19.90, lng:-155.58 },
  { id:10, name:"Yemen Mocha Mattari", country:"Yemen", region:"Bani Matar", variety:"Typica", processingMethod:"Dry/Natural", flavorNotes:["winey","chocolate","earthy"], aroma:8.33, flavor:8.42, aftertaste:8.17, acidity:8.08, body:8.58, balance:8.25, totalScore:88.50, lat:15.55, lng:48.52 },
  { id:11, name:"Gesha Village Estate", country:"Ethiopia", region:"Bench Sheko", variety:"Gesha", processingMethod:"Washed", flavorNotes:["jasmine","bergamot","tropical fruit"], aroma:9.00, flavor:9.08, aftertaste:8.92, acidity:8.83, body:8.42, balance:9.00, totalScore:93.17, lat:6.13, lng:38.20 },
  { id:12, name:"Panama La Esmeralda Gesha", country:"Panama", region:"Boquete", variety:"Gesha", processingMethod:"Washed", flavorNotes:["floral","peach","bergamot"], aroma:8.92, flavor:9.00, aftertaste:8.83, acidity:8.75, body:8.33, balance:8.92, totalScore:92.67, lat:8.99, lng:-79.52 },
  { id:13, name:"Bourbon Pointu", country:"Réunion", region:"Cilaos", variety:"Bourbon Pointu", processingMethod:"Washed", flavorNotes:["low acidity","sweet","delicate"], aroma:8.25, flavor:8.42, aftertaste:8.17, acidity:7.50, body:8.17, balance:8.33, totalScore:87.75, lat:-21.12, lng:55.54 },
  { id:14, name:"Zambia AA Terranova", country:"Zambia", region:"Isoka", variety:"Bourbon", processingMethod:"Washed", flavorNotes:["blackcurrant","citrus","stone fruit"], aroma:8.42, flavor:8.58, aftertaste:8.25, acidity:8.50, body:8.25, balance:8.33, totalScore:89.08, lat:-13.13, lng:27.85 },
  { id:15, name:"Limu Washed", country:"Ethiopia", region:"Limu", variety:"Heirloom", processingMethod:"Washed", flavorNotes:["winey","spicy","citrus"], aroma:8.33, flavor:8.42, aftertaste:8.17, acidity:8.42, body:8.33, balance:8.25, totalScore:88.58, lat:6.13, lng:38.20 },
  { id:16, name:"Coatepec Altura", country:"Mexico", region:"Veracruz", variety:"Typica", processingMethod:"Washed", flavorNotes:["chocolate","nutty","mild"], aroma:7.92, flavor:8.08, aftertaste:7.83, acidity:8.00, body:8.17, balance:8.00, totalScore:86.75, lat:23.63, lng:-102.55 },
  { id:17, name:"Peaberry Kilimanjaro", country:"Tanzania", region:"Kilimanjaro", variety:"Bourbon", processingMethod:"Washed", flavorNotes:["bright","fruity","wine-like"], aroma:8.25, flavor:8.33, aftertaste:8.17, acidity:8.58, body:8.00, balance:8.17, totalScore:88.25, lat:-6.37, lng:34.89 },
  { id:18, name:"Yemeni Al-Makha", country:"Yemen", region:"Al-Mahwit", variety:"Typica", processingMethod:"Natural", flavorNotes:["chocolate","dried fruit","complex"], aroma:8.42, flavor:8.50, aftertaste:8.25, acidity:8.08, body:8.67, balance:8.33, totalScore:88.92, lat:15.55, lng:48.52 },
  { id:19, name:"Harrar Longberry", country:"Ethiopia", region:"Harar", variety:"Heirloom", processingMethod:"Dry/Natural", flavorNotes:["blueberry","winey","bold"], aroma:8.50, flavor:8.58, aftertaste:8.33, acidity:8.25, body:8.75, balance:8.33, totalScore:89.50, lat:6.13, lng:38.20 },
  { id:20, name:"Rwandan Bourbon", country:"Rwanda", region:"Musasa", variety:"Bourbon", processingMethod:"Washed", flavorNotes:["caramel","citrus","clean"], aroma:8.42, flavor:8.50, aftertaste:8.25, acidity:8.58, body:8.17, balance:8.42, totalScore:89.17, lat:-1.94, lng:29.87 },
  { id:21, name:"Toraja Sulawesi", country:"Indonesia", region:"Sulawesi", variety:"Typica", processingMethod:"Wet-Hulled", flavorNotes:["earthy","cocoa","dark spice"], aroma:8.00, flavor:8.17, aftertaste:7.92, acidity:7.75, body:8.75, balance:8.08, totalScore:87.50, lat:-0.79, lng:113.92 },
  { id:22, name:"Minas Gerais Natural", country:"Brazil", region:"Cerrado", variety:"Mundo Novo", processingMethod:"Natural", flavorNotes:["chocolate","nutty","low acidity"], aroma:8.08, flavor:8.25, aftertaste:8.00, acidity:7.83, body:8.58, balance:8.17, totalScore:87.83, lat:-14.24, lng:-51.93 },
  { id:23, name:"Cauca Washed", country:"Colombia", region:"Cauca", variety:"Colombia", processingMethod:"Washed", flavorNotes:["grape","tropical","sweet"], aroma:8.50, flavor:8.67, aftertaste:8.33, acidity:8.58, body:8.33, balance:8.42, totalScore:89.67, lat:4.71, lng:-74.07 },
  { id:24, name:"Kenya AA Karatu", country:"Kenya", region:"Kirinyaga", variety:"SL-28", processingMethod:"Washed", flavorNotes:["blackcurrant","tomato","bright acidity"], aroma:8.75, flavor:8.83, aftertaste:8.58, acidity:9.00, body:8.25, balance:8.67, totalScore:91.33, lat:-0.02, lng:37.91 },
  { id:25, name:"Antigua Pulped Natural", country:"Guatemala", region:"Huehuetenango", variety:"Catuai", processingMethod:"Pulped Natural", flavorNotes:["chocolate","cherry","caramel"], aroma:8.25, flavor:8.42, aftertaste:8.17, acidity:8.17, body:8.50, balance:8.33, totalScore:88.42, lat:14.64, lng:-90.51 },
];

const FLAGS = {
  Ethiopia:"🇪🇹", Guatemala:"🇬🇹", Colombia:"🇨🇴", "Costa Rica":"🇨🇷",
  Indonesia:"🇮🇩", Jamaica:"🇯🇲", USA:"🇺🇸", Yemen:"🇾🇪", Panama:"🇵🇦",
  "Réunion":"🇷🇪", Zambia:"🇿🇲", Mexico:"🇲🇽", Tanzania:"🇹🇿", Rwanda:"🇷🇼",
  Brazil:"🇧🇷", Kenya:"🇰🇪"
};

const REST_COUNTRIES_MAP = {
  Ethiopia: "eth", Guatemala: "gtm", Colombia: "col", "Costa Rica": "cri",
  Indonesia: "idn", Jamaica: "jam", USA: "usa", Yemen: "yem", Panama: "pan",
  Zambia: "zmb", Mexico: "mex", Tanzania: "tza", Rwanda: "rwa",
  Brazil: "bra", Kenya: "ken"
};

function getFlag(country) {
  return FLAGS[country] || '☕';
}
