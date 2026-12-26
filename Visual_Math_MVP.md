# Interaktiv matematika — birinchi ishlaydigan versiya

## Agentga topshiriq

O‘zbek tilida, telefon va kompyuterda ishlaydigan uchta to‘liq interaktiv dars yarat. Reja yozish bilan to‘xtama. Avval repozitoriy, mahalliy ko‘rsatmalar va mavjud paketlarni tekshir. Mavjud ishlarni saqla. Bo‘sh loyiha bo‘lsa, quyidagi stack bilan boshlagin. Birinchi darsni boshidan oxirigacha ishlatib ko‘r, keyin qolgan ikkitasini tugat. Yakunda testlarni ishga tushir va ishga tushirish qo‘llanmasini topshir.

“Interaktiv matematika” vaqtinchalik nom. Uni bitta konfiguratsiyadan almashtirish mumkin bo‘lsin. Brilliant’dagi qisqa savol va darhol javob olish tajribasidan, 3Blue1Brown’dagi tushunchani harakat orqali ochib berish uslubidan ilhomlan. Matn, chizma, dizayn va animatsiyalarni mustaqil yarat.

## 1. O‘quvchiga beriladigan qiymat

O‘quvchi dars oxirida natijani hisoblay olsin va formula nima uchun ishlashini chizma yordamida tushuntira olsin. Birinchi sinov auditoriyasi — 7–9-sinf o‘quvchilari. Darslarni sinf bo‘yicha qat’iy bog‘lashdan oldin mahalliy o‘qituvchi bilan tekshir. Trigonometriya darsi uchun koordinatalar va to‘g‘ri burchakli uchburchak tushunchalari kerak. Har bir dars taxminan 5–10 daqiqa, vaqt cheklovi yo‘q.

Har bir darsda o‘quvchi avval taxmin qiladi, shaklni o‘zi o‘zgartiradi, o‘zgarish sababini kuzatadi, formulani hosil qiladi va yangi misol yechadi. Javob xato bo‘lsa, chizma aynan qaysi qadamni qayta ko‘rish kerakligini ko‘rsatadi. Faqat video, matn yoki testdan iborat sahna asosiy tajriba o‘rnini bosmaydi.

## 2. Texnik tanlov

| Qatlam | Tanlov | Sabab |
| --- | --- | --- |
| Ilova | React, TypeScript strict, Vite | Uchala dars brauzerda hisoblanadi. Statik tarqatish va kichik modullar yetarli |
| Chizmalar | SVG, viewBox, Pointer Events | Shakllarni aniq koordinatalarda chizish, kattalashtirish va bevosita boshqarish mumkin |
| Animatsiya | GSAP Timeline | Bo‘laklar harakatini muvofiqlashtirish, orqaga qaytarish va istalgan nuqtada to‘xtatish uchun |
| Formulalar | KaTeX, lokal shriftlar | Matematik yozuv va MathML. Faqat muallif yozgan formulalarni render qil |
| UI | CSS Modules, CSS o‘zgaruvchilari, native HTML controls | Telefon ekraniga moslashish va klaviatura bilan ishlash oson |
| Holat | React useReducer, lokal komponent holati, localStorage | Harakatlar, qadamlar va qurilmadagi progress uchun yetarli |
| Test | Vitest, React Testing Library, Playwright | Matematik invariantlar, UI va haqiqiy brauzer oqimlarini alohida tekshirish |

Paketlarning o‘zaro mos barqaror versiyalarini tanla. Yangi repoda npm, lockfile va Node LTS versiyasini qayd et. Har bir darsni dinamik import qil. Hash marshrutlar statik hostingda to‘g‘ridan to‘g‘ri ochilsin. Production build — dist/.

Uchala tajriba ham 2D. Hozircha WebGL, Three.js, video render, murakkab matematik parser, API server, DB, login, to‘lov, AI chatbot, CMS va reyting kerak emas. Keyinchalik 3D jismlar uchun Three.js’ni alohida yuklanadigan sahnaga qo‘shish mumkin. Serverni qurilmalararo sinxronlash yoki sinf boshqaruviga talab tasdiqlanganda tanla.

## 3. Foydalanuvchi oqimi va dizayn

- `#/` — uchta dars. Har birida haqiqiy SVG miniatyura, bitta qiziqtiruvchi savol, kerakli boshlang‘ich bilim va “Boshlash”, “Davom etish” yoki “Qayta ko‘rish” tugmasi. Eng yuqorida oxirgi tugallanmagan darsga qaytish. Reklama yoki ro‘yxatdan o‘tish oynasi yo‘q.
- `#/dars/pifagor`, `#/dars/doira`, `#/dars/trigonometriya` — havoladan to‘g‘ridan to‘g‘ri ochiladi. Noma’lum manzil darslar ro‘yxatiga qaytish imkonini beradi.
- Dars sarlavhasi yonida “2 / 5” kabi progress. Bitta qadamda bitta asosiy savol, bitta sahna va bitta aniq vazifa. “Oldingi”, “Keyingi”, “Ishora”, “Qayta boshlash”. Qayta boshlash faqat joriy darsni tasdiqdan so‘ng tozalaydi.
- Katta ekranda chapda taxminan 60% chizma, o‘ngda savol va boshqaruvlar. Telefonda savol → sahna → boshqaruv → izoh. Slider surilganda natija ekrandan chiqib ketmasin. 360 px kenglikda gorizontal scroll bo‘lmasin.
- Chizma foni to‘q ko‘k (#101827), matn oqish (#F4F7FB). Bir kattalikning rangi va belgisi barcha qadamlar va formulalarda saqlansin. Masalan, a — moviy, b — sariq, c — pushti. Rangga qo‘shimcha harf va chiziq uslubini ishlat. Dekorativ harakatlarni chekla.
- O‘zbek lotin yozuvi, sodda va qisqa gaplar, html lang="uz". Masalan, “Ko‘k uchburchakni sur. Oq joyning yuzi o‘zgardimi?” Barcha UI matnlari, xato va bo‘sh holatlar ham o‘zbekcha bo‘lsin.

## 4. Dars ssenariylari

### 4.1. Pifagor teoremasi — “Kvadratlar orasida qanday bog‘lanish bor?”

**Maqsad.** O‘quvchi teng yuzalarni qayta joylash orqali a² + b² = c² ni tushuntiradi. c doim to‘g‘ri burchak qarshisidagi tomon.

1. **Taxmin.** Katetlari 3 va 4 bo‘lgan to‘g‘ri burchakli uchburchak chiz. Burchakni kichik kvadrat bilan belgilagin. “Eng uzun tomon 5, 6 yoki 7 birlikmi?” Tanlovni saqla. Taxmin xato bo‘lsa ham tajribani och.
2. **Tajriba.** Har uch tomonga tashqaridan kvadrat qur. Katetlarni 2–8 oralig‘ida 1 qadam bilan slider yoki tutqich orqali o‘zgartir. Kvadrat ichida yuza va tashqarida tomon uzunligini ko‘rsat. Dastlab 9, 16 va 25. “Qaysi ikki yuzani qo‘shsak uchinchi yuza chiqadi?” Bir nechta misolni sinab ko‘rishga ruxsat ber.
3. **Isbot.** Tomoni L = a + b bo‘lgan katta kvadratga to‘rtta bir xil uchburchak joylashtir. Dastlab markazda c tomonli kvadrat qoladi. “Qayta joyla” bosilganda uchburchaklar siljib va aylanib, ikkinchi tartibda a² va b² joy qoldiradi. Pauza va vaqt sliderini ber. Harakat davomida uchburchak shakli cho‘zilmasin. Faqat yakuniy ikki holatdagi bo‘sh yuzalarni taqqosla.
4. **Sabab.** “Katta kvadrat ham, to‘rtta uchburchak ham o‘zgarmadi. Demak, qolgan yuza ham teng.” Markazdagi burchak 90° ekanini ikki o‘tkir burchak yig‘indisi orqali ko‘rsat. c² = (a+b)² − 4·ab/2 = a²+b² ni rangli qismlarga ajratib och.
5. **Mustaqil misol.** “Narvon devordan 5 m uzoqda turibdi. U 12 m balandlikka yetadi. Narvon uzunligi qancha?” Devorga tik belgini qo‘y. Javob 13 m. 17 kiritilsa, katetlar bo‘ylab yo‘l va narvonni alohida yorit. 169 kiritilsa, “169 — kvadratning yuzi. Uning tomoni qancha?” Yakuniy savolda tenglik sababini tanlat.

**Geometriya uchun tayanch.** Lokal koordinatalarda tashqi kvadrat [0,L]². Birinchi holatdagi ichki kvadrat uchlari (a,0), (L,a), (b,L), (0,b). Har tashqi burchakni unga yaqin ikki ichki uch bilan birlashtir. Ikkinchi holatda x=a va y=a chiziqlari yordamida yuqori chap va pastki o‘ngda kvadratlar qoldir. Qolgan ikkita to‘rtburchakni diagonal bilan ajrat. Uchburchaklarni to‘g‘ri burchak uchidan boshlab a va b katetlar bo‘yicha mosla. Akslantirish talab qilmaydigan diagonallarni tanla. Harakatni translate va rotate bilan bajargin. c ni Math.hypot(a,b) bilan hisobla, c² uchun a²+b² ni ishlat.

### 4.2. Doira yuzi — “πr² qayerdan keladi?”

**Maqsad.** O‘quvchi doira yuzi va aylana uzunligini ajratadi, πr ko‘paytuvchisini izohlaydi.

1. **Taxmin.** “Radius 2 marta oshsa, yuza necha marta oshadi?” 2, 4, 8 variantlari. Radiusi r va 2r bo‘lgan doiralarni bir xil masshtabda ko‘rsat.
2. **Bo‘lish.** r = 3 dan boshla. Radius 1–6, sektorlar soni 4, 8, 16, 32, 64, 128. Sektorlarni ikki guruhga belgilab, yarim aylanalarni ajrat. Bitta sektor burchagi 2π/n. Yoylar haqiqiy SVG arc bo‘lsin.
3. **Yoyish.** “Bo‘laklarni ter” tugmasi sektorlarni biri tepaga, biri pastga qaragan holda yonma-yon joylashtiradi. Teskari harakat va qo‘lda boshqariladigan progress bo‘lsin. n o‘zgarsa, hozirgi progress saqlansin. “Bo‘laklar ko‘payganda yuqori chet qanday o‘zgaradi?”
4. **Xulosa.** Yuqoridagi yoylar umumiy uzunligi aylananing yarmi — πr. Pastdagi yoylar ham shuncha. Chekli n da chetlar egri. n ortganda shakl asosi πr, balandligi r bo‘lgan to‘g‘ri to‘rtburchakka yaqinlashadi. Yuzani o‘zgartirmadik, demak S = πr·r. Avvalgi taxminga qayt, radius ikki baravar oshganda S to‘rt marta oshishini ko‘rsat.
5. **Mustaqil misol.** “Diametri 10 sm bo‘lgan doiraning yuzi necha π sm²?” Kiritish maydoni yonida π sm² tayyor tursin. To‘g‘ri koeffitsiyent 25. 100 kiritilsa, diametrni ikkiga bo‘lib radiusni ko‘rsat. 10 kiritilsa, aylana uzunligi bilan yuzani taqqosla. Yakunda “Nega asos 2πr emas?” savolini ber.

**Hisoblash.** α = π/n, yarim vatar w = r·sin(α), sektor markazidan vatargacha h = r·cos(α). Juft indeksli sektor uchi (i·w,0), yoyi yuqoriga, toq indeksli uchi (i·w,h), yoyi pastga qarasin, y yuqoriga o‘sadigan lokal tizimdan foydalan. Qo‘shni radial qirralar ustma-ust tushsin. Bir qatordagi vatarlar jami n·w → πr. Chekli n da bu qiymat bilan yoylar yig‘indisini teng deb yozma. ViewBox chetdagi yoylar va yozuvlarni ham qamrasin.

### 4.3. Sinus va kosinus — “Aylana qanday qilib to‘lqinga aylanadi?”

**Maqsad.** O‘quvchi birlik aylanadagi nuqtaning gorizontal va vertikal koordinatalarini grafik bilan bog‘laydi.

1. **Taxmin.** “Nuqta aylananing eng yuqorisiga chiqsa, uning balandligi qancha bo‘ladi?” Markaz (0,0), radius 1. Birlik nima ekanini ko‘rsat.
2. **Tajriba.** Nuqtani aylana bo‘ylab surish va 0°–360° slider. 0°, 30°, 45°, 60°, 90°, 180°, 270°, 360° tezkor tugmalari. Musbat yo‘nalish soat miliga teskari. Gorizontal proyeksiya x, vertikal proyeksiya y. 30° da y=1/2 ni ko‘rsat.
3. **Bog‘lanish.** x = cos θ va y = sin θ ni och. Aylana yonida, mobil ekranda pastida, gorizontal o‘qi burchak bo‘lgan grafik qur. Nuqtaning balandligini sinus grafigiga bog‘la. “Kosinusni ko‘rsat” bilan ikkinchi egri chiziqni yoq. Ikkala sahna bir xil θ dan hisoblansin.
4. **Kuzatish.** “Aylantir” bir aylanishni boshlaydi. Pauza, orqaga surish, qayta ijro mavjud. “Qaysi oraliqda sinus manfiy?” Pastki yarim aylana va grafikning tegishli qismini birga yorit. Javob 180° < θ < 360°. Chegaralarda qiymat nol.
5. **Mustaqil misol.** “θ = 150° bo‘lsa, sinus va kosinus ishoralari qanday?” To‘g‘ri javob (+,−). Xatoda nuqta qaysi chorakda ekanini va o‘qlarni ko‘rsat. So‘ng “270° da nuqta koordinatalari qanday?” Javob (0,−1). Javob berishdan oldin tayyor koordinatalarni yashir.

**Hisoblash.** Matematik koordinatalarni SVG ekraniga (cx + R·x, cy − R·y) orqali o‘tkaz. Math.sin va Math.cos uchun radian ishlat. Drag uchun SVG transformatsiyasini teskari qo‘lla va atan2 dan foydalan. Markazga juda yaqin kursorni e’tiborsiz qoldir. 360° sliderda 0° ga sakramasin. 1e−10 dan kichik qiymatlarni chiqarishda nolga almashtir. Hisoblashda yaxlitlama.

## 5. Kod tuzilishi va holat

| Yo‘l | Mas’uliyat |
| --- | --- |
| src/app/ | Marshrutlar, dars katalogi, umumiy dizayn |
| src/lesson/ | LessonShell, StepNav, savol, ishora, yakun, progress |
| src/visual/ | SvgStage, koordinata transformatsiyasi, DraggablePoint, TimelineControls, Formula |
| src/lessons/{slug}/ | index.ts, steps.ts, geometry.ts, Scene.tsx, assessment.ts, geometry.test.ts |
| src/storage/ | Progressni o‘qish, tekshirish va yozish |
| e2e/ | Uchala darsni boshidan oxirigacha tekshirish |

Darslar typed TypeScript modullari bo‘lsin. Umumiy qobiq darsga xos geometriyani bilmasin. Birinchi darsda ishlatilgan mexanizm ikkinchi darsda qayta kerak bo‘lsa umumlashtir. Universal sahna tili yoki vizual muharrir qurma.

~~~ts
type StepKind = 'predict' | 'explore' | 'explain' | 'practice'
type Result = { correct: boolean; message: string; highlight?: string }
type Step = { id: string; kind: StepKind; prompt: string; hint?: string }
type Progress<P> = {
  version: 1
  stepId: string
  params: P
  answers: Record<string, string>
  completed: boolean
}
~~~

- Har dars o‘z parametrlarini tekshiradi. Qadamlar ID orqali saqlansin. Hisoblangan nuqtalar, SVG va animatsiya kadrlarini saqlama. Storage kaliti — visual-math:v1:{slug}. Qadam, javob va yakunlangan boshqaruv o‘zgarishida yoz. Yaroqsiz JSON yoki taqiqlangan storage ilovani to‘xtatmasin. Saqlanmasa, foydalanuvchiga qisqa xabar ber.
- Bir parametrning yagona manbasi bo‘lsin. Slider va drag bir xil yangilash funksiyasini chaqiradi. Animatsiya progressi 0–1 oralig‘ida. React va GSAP bir vaqtning o‘zida ayni SVG atributini boshqarmasin. Qadamdan chiqishda timeline va listenerlarni tozala. Avtomatik ijro paytida qo‘lda surish pauza qiladi.
- Taxmin uchun har qanday tanlov yetarli. Tajribada slayder, tugma yoki klaviaturadan kamida bir mazmunli harakat talab qil. “Keyingi” faol bo‘lmasa, sababni yoz. Xatoda oldingi ishni o‘chirma. Ikkinchi xatodan keyin yechimni bosqichma-bosqich ochish mumkin. Yechim ko‘rilsa, mustaqil tekshirish uchun boshqa misol ber.
- Zaxira misollar — 6 va 8 katet → 10, diametr 8 → 16π, 210° → (−,−) va 180° → (−1,0). Sonli maydonlarda vergul yoki nuqtani qabul qil, bo‘sh va yaroqsiz qiymatlarni rad et. Dars mustaqil misol va sabab savoli to‘g‘ri bajarilgach tugallansin.
- Ism, telefon, email, uchinchi tomon analitikasi yoki tashqi AI xizmatini talab qilma. Qurilmadagi progress o‘chirilishi mumkinligini ko‘rsat.

## 6. Sifat mezonlari

- [ ] 360×800, 390×844, 768×1024 va 1440×900 da chizma, formulalar va tugmalar kesilmaydi. Touch nishonlari kamida 44×44 CSS px. Touch scroll faqat faol drag hududida cheklanadi.
- [ ] Har bir drag uchun slider yoki tugma mavjud. Tab tartibi mantiqiy, fokus ko‘rinadi. SVG uchun nom, qisqa tavsif va sonli muqobil berilgan. Javob izohi aria-live orqali o‘qiladi, har bir animatsiya kadri e’lon qilinmaydi.
- [ ] prefers-reduced-motion holatida majburiy animatsiyasiz boshlang‘ich va yakuniy holatni qadam bilan almashtirish mumkin. Asosiy mazmun saqlanadi.
- [ ] 128 sektor bilan surish va qayta boshlashni profilla. Maqsad 60 fps. Har kadrda to‘liq sahifani qayta render qilma. O‘lchangan natijani qurilma va brauzer bilan README’da qayd et, tekshirilmaganini ochiq belgilagin.
- [ ] Matematik testlar 2–8 oralig‘idagi barcha butun katet juftliklarida uchburchak yuzalari, ichki kvadrat tomonlari, ikkala joylashuv va qoldiq yuzalar tengligini tekshiradi. Sonli taqqoslashda tolerans ishlat.
- [ ] Har bir n va r uchun sektor yuzalari yig‘indisi πr², qo‘shni qirralar mosligi, n oshganda vatarlar yig‘indisi πr ga yaqinlashishi tekshiriladi.
- [ ] 0°, 30°, 90°, 150°, 180°, 270°, 360° qiymatlari, choraklar ishoralari, sin²θ + cos²θ ≈ 1 va SVG koordinatalariga o‘tish testdan o‘tadi.
- [ ] Playwright bilan Chromium va WebKit’da uchala darsni tugatish, noto‘g‘ri javob, ishora, reset, pauza, reload, orqaga qaytish va katalogdagi progress tekshiriladi. Buzilgan storage va klaviatura oqimi uchun ham test yoz.
- [ ] Production build statik serverda ishlaydi. Sahifalarni yangilaganda xato, yo‘qolgan shrift, ishlamaydigan tugma yoki konsolda boshqarilmagan xatolar yo‘q.

## 7. Bitta agent uchun ish tartibi

1. Reponi tekshir, ishlayotgan qismlarni saqla. Ilova qobig‘i, dars katalogi, SVG sahnasi va test muhitini tayyorla.
2. Pifagor darsini barcha besh qadam, progress va testlari bilan yakunla. Avval geometriyani tekshir, keyin animatsiyani sozla. Mobil va desktop ekranlarni ko‘rib chiq.
3. Doira darsini yarat. Har ikki holatda barcha sektorlar saqlanishini tekshir. Ikkala darsdagi umumiy boshqaruvlarni ajrat.
4. Trigonometriya darsini yarat. Drag, slider, grafik va formula sinxronligini tekshir.
5. Klaviatura, touch, kam harakat rejimi, xato holatlari va production buildni tekshir. Vizual kamchiliklarni tuzat.
6. README’da o‘rnatish, ishga tushirish, statik hostingga joylash va to‘rtinchi dars qo‘shish tartibini yoz. Test natijalarini va qolgan cheklovlarni aniq ko‘rsat. Tashqi xizmatga joylash yoki pulli resurs sotib olish topshiriqqa kirmaydi.

Yangi loyiha uchun quyidagi buyruqlar ishlasin. Mavjud repoda uning paket menejeriga mos ekvivalentlarni README’da yoz.

~~~bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run test
npx playwright install chromium webkit
npm run test:e2e
npm run build
npm run preview
~~~

**Topshirish mezoni.** Toza muhitda loyiha ishga tushadi. Uchta dars haqiqiy matematik hisoblar, boshqariladigan animatsiya, xatoga mos izoh va saqlanadigan progress bilan yakunlanadi. Desktop va mobil ko‘rinishlarning skrinshotlarini hamda bajarilgan tekshiruvlar ro‘yxatini topshir. Bajarilmagan testni muvaffaqiyatli deb belgilama.

## 8. Birinchi foydalanuvchi sinovi

5–10 o‘quvchi bilan dastlabki sinov o‘tkazish tavsiya etiladi. Har biriga darsdan oldin bitta taxmin savoli ber. Yordamsiz ishlatishini kuzat. Yakunda darsda uchramagan misol berib, “Nega shunday?” deb so‘ra. Qayerda to‘xtagani, qaysi chizma yordam bergani va yangi misolni qanday tushuntirganini anonim qayd et. Bu kichik sinov interfeys va tushuntirishdagi muammolarni aniqlash uchun. Keyingi darslarni natijalarga qarab tanla.
