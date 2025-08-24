// ---------- i18n ----------
const i18n = {
  ar:{
    site_title:"موقع حساب وزن وجرعات الأطفال",site_sub:"بإشراف د. أحمد فوزي — للاستخدام التعليمي فقط",
    tab_calc:"الحاسبة",tab_fever:"السخونية",tab_cough:"السعال",tab_vomit:"الترجيع",tab_diarrhea:"الإسهال",tab_constipation:"الإمساك",tab_colic:"المغص",tab_allergy:"الحساسية",tab_pain:"المسكنات",tab_abx:"مضادات حيوية",tab_notes:"تنبيهات",
    calc_title:"📊 أدخل العمر (سنوات + شهور) — الحساب تلقائي",age_years:"العمر (سنوات)",age_months:"الشهور الإضافية",est_weight:"الوزن المثالي (تقديري)",calc_hint:"يتم تقدير الوزن تلقائيًا من العمر ثم تُحسب جرعات كل قسم على هذا الأساس.",
    quick_links:"🧭 اذهب مباشرة لقسم:",
    fever_title:"🌡️ خافضات الحرارة",para_info:"10–15 مجم/كجم كل 4–6 ساعات — أقصى 60 مجم/كجم/يوم",ibu_info:"5–10 مجم/كجم كل 6–8 ساعات — أقصى 40 مجم/كجم/يوم — يُتجنب أقل من 6 أشهر",
    cough_title:"🤧 السعال/نزلات البرد (معلومات عامة)",cough_hint:"الأدوية حسب السبب. يُفضّل السوائل والراحة. تجنّب مزيلات الاحتقان للأطفال الصغار.",amb_info:"2.5–5 مجم/كجم/يوم مقسمة 2–3 جرعات",
    vomit_title:"🤢 الترجيع",
    diarrhea_title:"🚰 الإسهال",ors_hint:"العلاج الأساسي هو محلول معالجة الجفاف (ORS) — اتبع الجداول القياسية.",
    const_title:"🍽️ الإمساك",
    colic_title:"🤱 المغص",
    allergy_title:"🌿 الحساسية",
    pain_title:"💊 المسكنات",pain_hint:"نفس جرعات قسم السخونية (مع التحويل إلى مل وفق التركيز المختار).",
    abx_title:"🧫 مضادات حيوية (تعليمي — حسب تشخيص الطبيب)",
    notes_title:"تنبيهات هامة",n1:"هذه أرقام تعليمية عامة. لا تُعد وصفة طبية.",n2:"الرضع أقل من 3 أشهر مع حرارة ≥38° م يحتاجون تقييمًا عاجلًا.",n3:"تجنّب إعطاء الإيبوبروفين أقل من 6 أشهر.",n4:"استخدم الوزن الفعلي إن وُجد. القيم هنا تقديرية بناءً على العمر.",n5:"تحقّق من تركيز الشراب التجاري (مجم/5مل) قبل السحب بالمحقن المدرّج.",
    footer:"موقع تعليمي بإشراف د. أحمد فوزي — غير مخصص للطوارئ",
    conc_brand:"تركيز الشراب / الاسم التجاري:",form_note:"قد يتوفر أكياس/شراب — اختر التركيز:"
  },
  en:{
    site_title:"Pediatric Weight & Dosing Calculator",site_sub:"By Dr. Ahmed Fawzy — Educational use only",
    tab_calc:"Calculator",tab_fever:"Fever",tab_cough:"Cough",tab_vomit:"Vomiting",tab_diarrhea:"Diarrhea",tab_constipation:"Constipation",tab_colic:"Colic",tab_allergy:"Allergy",tab_pain:"Painkillers",tab_abx:"Antibiotics",tab_notes:"Notes",
    calc_title:"📊 Enter Age (years + months) — auto calculation",age_years:"Age (years)",age_months:"Additional months",est_weight:"Estimated ideal weight",calc_hint:"Weight is estimated from age; all doses calculated from that weight.",
    quick_links:"🧭 Jump to section:",
    fever_title:"🌡️ Antipyretics",para_info:"10–15 mg/kg every 4–6 h — max 60 mg/kg/day",ibu_info:"5–10 mg/kg every 6–8 h — max 40 mg/kg/day — avoid under 6 months",
    cough_title:"🤧 Colds/Cough (general)",cough_hint:"Treat cause. Encourage fluids/rest. Avoid decongestants in young children.",amb_info:"2.5–5 mg/kg/day divided 2–3 doses",
    vomit_title:"🤢 Vomiting",
    diarrhea_title:"🚰 Diarrhea",ors_hint:"ORS is the cornerstone — follow standard tables.",
    const_title:"🍽️ Constipation",
    colic_title:"🤱 Colic",
    allergy_title:"🌿 Allergy",
    pain_title:"💊 Painkillers",pain_hint:"Mirrors fever section doses (converted to mL by chosen concentration).",
    abx_title:"🧫 Antibiotics (educational — per clinician diagnosis)",
    notes_title:"Important warnings",n1:"Educational numbers, not a prescription.",n2:"Infants <3 months with fever ≥38°C need urgent assessment.",n3:"Avoid ibuprofen <6 months.",n4:"Use actual weight when available. Here we estimate from age.",n5:"Check commercial syrup concentration (mg/5mL) before drawing a dose.",
    footer:"Educational site by Dr. Ahmed Fawzy — Not for emergencies",
    conc_brand:"Syrup concentration / Brand:",form_note:"May be sachets/syrup — choose concentration:"
  }
};

let currentLang='ar';
function setLang(lang){
  currentLang=lang;const dict=i18n[lang];
  document.documentElement.lang=lang;document.documentElement.dir=(lang==='ar')?'rtl':'ltr';
  document.getElementById('btn-ar').classList.toggle('active',lang==='ar');
  document.getElementById('btn-en').classList.toggle('active',lang==='en');
  document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.getAttribute('data-i18n');if(dict[k]) el.textContent=dict[k];});
  // re-label placeholders
  document.getElementById('paraCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('ibuCustom').placeholder  = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('ambCustom').placeholder  = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('ondCustom').placeholder  = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('zincCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('raceCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('simeCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('loraCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('cetiCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('amoxCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
  document.getElementById('cefaCustom').placeholder = (lang==='ar')? 'مجم/5مل' : 'mg/5mL';
}

// ---------- tabs ----------
function showSection(id){
  document.querySelectorAll('main section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('nav .tabs button').forEach(btn=>btn.classList.toggle('active',btn.dataset.tab===id));
  if(id==='pain'){
    document.getElementById('analgesicsMirror').innerHTML =
      document.getElementById('fever').querySelector('.card').innerHTML;
  }
}

// ---------- Weight estimation (educational) ----------
function estimateIdealWeightKg(totalMonths){
  if(totalMonths<=12){return 3.5 + 0.5*totalMonths;} // ~3.5 kg at birth +0.5 kg/mo
  const years = totalMonths/12;
  if(years<=5){return (years*2)+8;} // 1–5y
  return (years*3)+7; // 6–12y
}

function fmt1(n){return (Math.round(n*10)/10).toFixed(1);} // one decimal
function round05(n){return (Math.round(n*2)/2).toFixed(1);} // round to 0.5

// ---------- Brand/Concentration data (examples common in MEA markets) ----------
const brands = {
  paracetamol: [ // mg/5mL
    {name:'Calpol 120 mg/5mL', conc:120},
    {name:'Panadol Baby & Infant 120 mg/5mL', conc:120},
    {name:'Adol 120 mg/5mL', conc:120},
    {name:'Higher strength 250 mg/5mL', conc:250},
    {name:'Custom…', conc:null}
  ],
  ibuprofen: [
    {name:'Brufen Suspension 100 mg/5mL', conc:100},
    {name:'Nurofen Kids 100 mg/5mL', conc:100},
    {name:'Advil Pediatric 100 mg/5mL', conc:100},
    {name:'Custom…', conc:null}
  ],
  ambroxol: [
    {name:'Mucosolvan 15 mg/5mL', conc:15},
    {name:'Custom…', conc:null}
  ],
  ondansetron: [
    {name:'Zofran 4 mg/5mL', conc:4},
    {name:'Custom…', conc:null}
  ],
  racecadotril: [
    {name:'Hidrasec (assume syrup) 30 mg/5mL', conc:30},
    {name:'Custom…', conc:null}
  ],
  zinc: [
    {name:'Zincat 10 mg/5mL', conc:10},
    {name:'Zinc syrup 20 mg/5mL', conc:20},
    {name:'Custom…', conc:null}
  ],
  simethicone: [
    {name:'Simethicone 20 mg/5mL', conc:20},
    {name:'Custom…', conc:null}
  ],
  loratadine: [
    {name:'Claritine Syrup 5 mg/5mL', conc:5},
    {name:'Custom…', conc:null}
  ],
  cetirizine: [
    {name:'Zyrtec Syrup 5 mg/5mL', conc:5},
    {name:'Custom…', conc:null}
  ],
  amoxicillin: [
    {name:'Amoxil 125 mg/5mL', conc:125},
    {name:'Amoxil 250 mg/5mL', conc:250},
    {name:'Custom…', conc:null}
  ],
  cefalexin: [
    {name:'Keflex 125 mg/5mL', conc:125},
    {name:'Keflex 250 mg/5mL', conc:250},
    {name:'Custom…', conc:null}
  ]
};

function fillBrandSelect(id, list){
  const sel=document.getElementById(id);
  sel.innerHTML='';
  list.forEach((b,i)=>{
    const opt=document.createElement('option');
    opt.value = (b.conc==null)? 'custom' : b.conc;
    opt.textContent = b.name;
    sel.appendChild(opt);
  });
}

function getConcMgPer5mL(selectId, inputId){
  const sel = document.getElementById(selectId);
  if(sel.value==='custom'){
    const v = Number(document.getElementById(inputId).value||0);
    return v>0 ? v : null;
  }
  return Number(sel.value);
}

function mgToMl(mg, mgPer5mL){
  if(!mgPer5mL || mgPer5mL<=0) return null;
  const mgPerMl = mgPer5mL/5;
  return mg / mgPerMl; // mL
}

// ---------- Age/weight and outputs ----------
function calcOutputs(){
  const y = Number(document.getElementById('ageYears').value||0);
  const m = Number(document.getElementById('ageMonths').value||0);
  const totalMonths = (y*12)+m;
  if(totalMonths<0 || totalMonths>144){
    document.getElementById('idealKg').value='—';
    document.getElementById('ageWarnings').textContent=(currentLang==='ar')? '❌ أدخل عمرًا بين 0 و 12 سنة' : '❌ Enter age 0–12 years';
    renderAll(0, totalMonths);
    return;
  }
  const w = estimateIdealWeightKg(totalMonths);
  document.getElementById('idealKg').value = fmt1(w);
  const warns=[];
  if(totalMonths<3){warns.push((currentLang==='ar')?'⚠️ أقل من 3 أشهر — أي سخونية تستلزم تقييمًا عاجلًا':'⚠️ Under 3 months — fever needs urgent assessment');}
  if(totalMonths<6){warns.push((currentLang==='ar')?'⚠️ تجنّب الإيبوبروفين أقل من 6 أشهر':'⚠️ Avoid ibuprofen under 6 months');}
  document.getElementById('ageWarnings').innerHTML = warns.join('<br>');
  renderAll(w, totalMonths);
}

function renderAll(weight, totalMonths){
  // Paracetamol (per dose 10–15 mg/kg)
  const paraConc = getConcMgPer5mL('paraBrand','paraCustom');
  const paraMinMg = 10*weight, paraMaxMg=15*weight, paraDayMax=60*weight;
  let paraText = `📏 ${Math.round(paraMinMg)}–${Math.round(paraMaxMg)} mg/جرعة • ⏱️ كل 4–6 س • 🚫 ${Math.round(paraDayMax)} mg/يوم`;
  if(paraConc){ const minMl = mgToMl(paraMinMg, paraConc), maxMl = mgToMl(paraMaxMg, paraConc);
    paraText += ` → ≈ ${round05(minMl)}–${round05(maxMl)} mL/جرعة @ ${paraConc} mg/5mL`; }
  document.getElementById('paracetamolOut').innerHTML = paraText;

  // Ibuprofen (5–10 mg/kg) + age check
  const ibuConc = getConcMgPer5mL('ibuBrand','ibuCustom');
  let ibuText = (totalMonths<6)? (currentLang==='ar'?'❌ لا يُستخدم أقل من 6 أشهر':'❌ Avoid under 6 months')
                              : `📏 ${Math.round(5*weight)}–${Math.round(10*weight)} mg/جرعة • ⏱️ كل 6–8 س • 🚫 ${Math.round(40*weight)} mg/يوم`;
  if(ibuConc && totalMonths>=6){ const minMl = mgToMl(5*weight, ibuConc), maxMl = mgToMl(10*weight, ibuConc);
    ibuText += ` → ≈ ${round05(minMl)}–${round05(maxMl)} mL/جرعة @ ${ibuConc} mg/5mL`; }
  document.getElementById('ibuprofenOut').innerHTML = ibuText;

  // Ambroxol (daily)
  const ambConc = getConcMgPer5mL('ambBrand','ambCustom');
  const ambMin = 2.5*weight, ambMax=5*weight;
  let ambText = `📅 ${Math.round(ambMin)}–${Math.round(ambMax)} mg/اليوم ÷ 2–3 جرعات`;
  if(ambConc){ const minMl = mgToMl(ambMin, ambConc), maxMl = mgToMl(ambMax, ambConc);
    ambText += ` → ≈ ${round05(minMl)}–${round05(maxMl)} mL/اليوم @ ${ambConc} mg/5mL`; }
  document.getElementById('ambroxolOut').innerHTML = ambText;

  // Ondansetron (per dose 0.15 mg/kg)
  const ondConc = getConcMgPer5mL('ondBrand','ondCustom');
  const ondMg = 0.15*weight;
  let ondText = `📏 ${fmt1(ondMg)} mg لكل جرعة (بوصفة طبيب)`;
  if(ondConc){ const ml = mgToMl(ondMg, ondConc); ondText += ` → ≈ ${round05(ml)} mL/جرعة @ ${ondConc} mg/5mL`; }
  document.getElementById('ondansetronOut').innerHTML = ondText;

  // Racecadotril (per dose 1.5 mg/kg, TID)
  const raceConc = getConcMgPer5mL('raceBrand','raceCustom');
  const raceMg = 1.5*weight;
  let raceText = `📏 ${Math.round(raceMg)} mg/جرعة × 3/يوم`;
  if(raceConc){ const ml = mgToMl(raceMg, raceConc); raceText += ` → ≈ ${round05(ml)} mL/جرعة @ ${raceConc} mg/5mL`; }
  document.getElementById('racecadotrilOut').innerHTML = raceText;

  // Zinc (10 or 20 mg/day)
  const zincConc = getConcMgPer5mL('zincBrand','zincCustom');
  const zn = (weight<10)?10:20;
  let zincText = `📅 ${zn} mg/اليوم لمدة 10–14 يومًا`;
  if(zincConc){ const ml = mgToMl(zn, zincConc); zincText += ` → ≈ ${round05(ml)} mL/اليوم @ ${zincConc} mg/5mL`; }
  document.getElementById('zincOut').innerHTML = zincText;

  // Lactulose (mL/day)
  const lactMin = 1*weight, lactMax=3*weight;
  document.getElementById('lactuloseOut').innerHTML = `📅 ${fmt1(lactMin)}–${fmt1(lactMax)} mL/اليوم ÷ 1–2 جرعات`;

  // PEG (grams/day)
  const pegMin = 0.4*weight, pegMax=0.8*weight;
  document.getElementById('pegOut').innerHTML = `📅 ${fmt1(pegMin)}–${fmt1(pegMax)} g/اليوم (≈ استخدم عدد الساشيه وفق النشرة)`;

  // Simethicone (informational)
  const sConc = getConcMgPer5mL('simeBrand','simeCustom');
  let sText = `ℹ️ اتبع تركيز المنتج.`;
  if(sConc){ const ml = mgToMl(20, sConc); sText += ` مثال: 20 mg → ≈ ${round05(ml)} mL @ ${sConc} mg/5mL`; }
  document.getElementById('simethiconeOut').innerHTML = sText;

  // Loratadine
  const lConc = getConcMgPer5mL('loraBrand','loraCustom');
  let lText = `ℹ️ مرة يوميًا حسب العمر/الوزن.`;
  if(lConc){ const ml = mgToMl(5, lConc); lText += ` مثال شائع 5 mg → ≈ ${round05(ml)} mL @ ${lConc} mg/5mL`; }
  document.getElementById('loratadineOut').innerHTML = lText;

  // Cetirizine
  const cConc = getConcMgPer5mL('cetiBrand','cetiCustom');
  let cText = `ℹ️ مرة يوميًا — قد يسبب نعاسًا.`;
  if(cConc){ const ml = mgToMl(5, cConc); cText += ` مثال شائع 5 mg → ≈ ${round05(ml)} mL @ ${cConc} mg/5mL`; }
  document.getElementById('cetirizineOut').innerHTML = cText;

  // Amoxicillin (daily 40–50 mg/kg/day ÷3)
  const amoxConc = getConcMgPer5mL('amoxBrand','amoxCustom');
  const amoxDayMin = 40*weight, amoxDayMax=50*weight;
  let amoxText = `📅 ${Math.round(amoxDayMin)}–${Math.round(amoxDayMax)} mg/اليوم ÷ 3 جرعات → ${Math.round(amoxDayMin/3)}–${Math.round(amoxDayMax/3)} mg/جرعة`;
  if(amoxConc){ const minMl = mgToMl(amoxDayMin/3, amoxConc), maxMl = mgToMl(amoxDayMax/3, amoxConc);
    amoxText += ` → ≈ ${round05(minMl)}–${round05(maxMl)} mL/جرعة @ ${amoxConc} mg/5mL`; }
  document.getElementById('amoxOut').innerHTML = amoxText;

  // Cefalexin
  const cefaConc = getConcMgPer5mL('cefaBrand','cefaCustom');
  const cefDayMin = 25*weight, cefDayMax=50*weight;
  let cefText = `📅 ${Math.round(cefDayMin)}–${Math.round(cefDayMax)} mg/اليوم ÷ 2–4 جرعات`;
  if(cefaConc){ const perDoseMin = cefDayMin/3, perDoseMax = cefDayMax/3;
    const minMl = mgToMl(perDoseMin, cefaConc), maxMl = mgToMl(perDoseMax, cefaConc);
    cefText += ` → لكل جرعة ≈ ${round05(minMl)}–${round05(maxMl)} mL @ ${cefaConc} mg/5mL`; }
  document.getElementById('cefalexinOut').innerHTML = cefText;

  // Mirror into pain
  document.getElementById('analgesicsMirror').innerHTML =
    `<div class="med"><h4>Paracetamol</h4><div>${document.getElementById('paracetamolOut').innerHTML}</div></div>`+
    `<hr/><div class="med"><h4>Ibuprofen</h4><div>${document.getElementById('ibuprofenOut').innerHTML}</div></div>`;
}

// ---------- Populate brand selects ----------
function initBrands(){
  fillBrandSelect('paraBrand', brands.paracetamol);
  fillBrandSelect('ibuBrand', brands.ibuprofen);
  fillBrandSelect('ambBrand', brands.ambroxol);
  fillBrandSelect('ondBrand', brands.ondansetron);
  fillBrandSelect('raceBrand', brands.racecadotril);
  fillBrandSelect('zincBrand', brands.zinc);
  fillBrandSelect('simeBrand', brands.simethicone);
  fillBrandSelect('loraBrand', brands.loratadine);
  fillBrandSelect('cetiBrand', brands.cetirizine);
  fillBrandSelect('amoxBrand', brands.amoxicillin);
  fillBrandSelect('cefaBrand', brands.cefalexin);
}

['paraBrand','ibuBrand','ambBrand','ondBrand','raceBrand','zincBrand','simeBrand','loraBrand','cetiBrand','amoxBrand','cefaBrand'].forEach(id=>{
  document.addEventListener('change', (e)=>{ if(e.target && e.target.id===id) calcOutputs(); });
});

['paraCustom','ibuCustom','ambCustom','ondCustom','raceCustom','zincCustom','simeCustom','loraCustom','cetiCustom','amoxCustom','cefaCustom'].forEach(id=>{
  document.addEventListener('input', (e)=>{ if(e.target && e.target.id===id) calcOutputs(); });
});

// Bind inputs
document.getElementById('ageYears').addEventListener('input', calcOutputs);
document.getElementById('ageMonths').addEventListener('input', calcOutputs);

// Init
initBrands();
setLang('ar');
calcOutputs();
