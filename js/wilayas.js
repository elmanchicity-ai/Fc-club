const wilayas = [
  { code: "01", name: "أدرار", nameFr: "Adrar", nameEn: "Adrar" },
  { code: "02", name: "الشلف", nameFr: "Chlef", nameEn: "Chlef" },
  { code: "03", name: "الأغواط", nameFr: "Laghouat", nameEn: "Laghouat" },
  { code: "04", name: "أم البواقي", nameFr: "Oum El Bouaghi", nameEn: "Oum El Bouaghi" },
  { code: "05", name: "باتنة", nameFr: "Batna", nameEn: "Batna" },
  { code: "06", name: "بجاية", nameFr: "Béjaïa", nameEn: "Bejaia" },
  { code: "07", name: "بسكرة", nameFr: "Biskra", nameEn: "Biskra" },
  { code: "08", name: "بشار", nameFr: "Béchar", nameEn: "Bechar" },
  { code: "09", name: "البليدة", nameFr: "Blida", nameEn: "Blida" },
  { code: "10", name: "البويرة", nameFr: "Bouira", nameEn: "Bouira" },
  { code: "11", name: "تمنراست", nameFr: "Tamanrasset", nameEn: "Tamanrasset" },
  { code: "12", name: "تبسة", nameFr: "Tébessa", nameEn: "Tebessa" },
  { code: "13", name: "تلمسان", nameFr: "Tlemcen", nameEn: "Tlemcen" },
  { code: "14", name: "تيارت", nameFr: "Tiaret", nameEn: "Tiaret" },
  { code: "15", name: "تيزي وزو", nameFr: "Tizi Ouzou", nameEn: "Tizi Ouzou" },
  { code: "16", name: "الجزائر", nameFr: "Alger", nameEn: "Algiers" },
  { code: "17", name: "الجلفة", nameFr: "Djelfa", nameEn: "Djelfa" },
  { code: "18", name: "جيجل", nameFr: "Jijel", nameEn: "Jijel" },
  { code: "19", name: "سطيف", nameFr: "Sétif", nameEn: "Setif" },
  { code: "20", name: "سعيدة", nameFr: "Saïda", nameEn: "Saida" },
  { code: "21", name: "سكيكدة", nameFr: "Skikda", nameEn: "Skikda" },
  { code: "22", name: "سيدي بلعباس", nameFr: "Sidi Bel Abbès", nameEn: "Sidi Bel Abbes" },
  { code: "23", name: "عنابة", nameFr: "Annaba", nameEn: "Annaba" },
  { code: "24", name: "قالمة", nameFr: "Guelma", nameEn: "Guelma" },
  { code: "25", name: "قسنطينة", nameFr: "Constantine", nameEn: "Constantine" },
  { code: "26", name: "المدية", nameFr: "Médéa", nameEn: "Medea" },
  { code: "27", name: "مستغانم", nameFr: "Mostaganem", nameEn: "Mostaganem" },
  { code: "28", name: "المسيلة", nameFr: "M'Sila", nameEn: "M'Sila" },
  { code: "29", name: "معسكر", nameFr: "Mascara", nameEn: "Mascara" },
  { code: "30", name: "ورقلة", nameFr: "Ouargla", nameEn: "Ouargla" },
  { code: "31", name: "وهران", nameFr: "Oran", nameEn: "Oran" },
  { code: "32", name: "البيض", nameFr: "El Bayadh", nameEn: "El Bayadh" },
  { code: "33", name: "إيليزي", nameFr: "Illizi", nameEn: "Illizi" },
  { code: "34", name: "برج بوعريريج", nameFr: "Bordj Bou Arréridj", nameEn: "Bordj Bou Arreridj" },
  { code: "35", name: "بومرداس", nameFr: "Boumerdès", nameEn: "Boumerdes" },
  { code: "36", name: "الطارف", nameFr: "El Tarf", nameEn: "El Tarf" },
  { code: "37", name: "تندوف", nameFr: "Tindouf", nameEn: "Tindouf" },
  { code: "38", name: "تيسمسيلت", nameFr: "Tissemsilt", nameEn: "Tissemsilt" },
  { code: "39", name: "الوادي", nameFr: "El Oued", nameEn: "El Oued" },
  { code: "40", name: "خنشلة", nameFr: "Khenchela", nameEn: "Khenchela" },
  { code: "41", name: "سوق أهراس", nameFr: "Souk Ahras", nameEn: "Souk Ahras" },
  { code: "42", name: "تيبازة", nameFr: "Tipaza", nameEn: "Tipaza" },
  { code: "43", name: "ميلة", nameFr: "Mila", nameEn: "Mila" },
  { code: "44", name: "عين الدفلى", nameFr: "Aïn Defla", nameEn: "Ain Defla" },
  { code: "45", name: "النعامة", nameFr: "Naâma", nameEn: "Naama" },
  { code: "46", name: "عين تموشنت", nameFr: "Aïn Témouchent", nameEn: "Ain Temouchent" },
  { code: "47", name: "غرداية", nameFr: "Ghardaïa", nameEn: "Ghardaia" },
  { code: "48", name: "غليزان", nameFr: "Relizane", nameEn: "Relizane" },
  { code: "49", name: "تيميمون", nameFr: "Timimoun", nameEn: "Timimoun" },
  { code: "50", name: "برج باجي مختار", nameFr: "Bordj Badji Mokhtar", nameEn: "Bordj Badji Mokhtar" },
  { code: "51", name: "أولاد جلال", nameFr: "Ouled Djellal", nameEn: "Ouled Djellal" },
  { code: "52", name: "بني عباس", nameFr: "Béni Abbès", nameEn: "Beni Abbes" },
  { code: "53", name: "إن صالح", nameFr: "In Salah", nameEn: "In Salah" },
  { code: "54", name: "إن قزام", nameFr: "In Guezzam", nameEn: "In Guezzam" },
  { code: "55", name: "تقرت", nameFr: "Touggourt", nameEn: "Touggourt" },
  { code: "56", name: "جانت", nameFr: "Djanet", nameEn: "Djanet" },
  { code: "57", name: "المغير", nameFr: "El M'Ghair", nameEn: "El M'Ghair" },
  { code: "58", name: "المنيعة", nameFr: "El Meniaa", nameEn: "El Meniaa" }
];

function getWilayaName(code, lang = 'ar') {
  const wilaya = wilayas.find(w => w.code === code);
  if (!wilaya) return '';
  if (lang === 'fr') return wilaya.nameFr;
  if (lang === 'en') return wilaya.nameEn;
  return wilaya.name;
}

function populateWilayaSelect(selectElement, lang = 'ar') {
  if (!selectElement) return;
  selectElement.innerHTML = '<option value="">-- اختر الولاية --</option>';
  wilayas.forEach(wilaya => {
    const option = document.createElement('option');
    option.value = wilaya.code;
    option.textContent = `${wilaya.code} - ${getWilayaName(wilaya.code, lang)}`;
    selectElement.appendChild(option);
  });
}
