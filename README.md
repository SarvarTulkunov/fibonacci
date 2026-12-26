# Interaktiv matematika

Uchta mavzu o‘zbek tilida. Har bir mavzuda uch bo‘lim bor. Istalgan vaqtda ular orasida almashish mumkin.

- **O‘rganish** (`#/mavzu/{slug}`) — hayotiy vaziyat, tushuncha, asoslash va yechilgan misol. Dastlabki uch qismdagi chizmalarni boshqarish mumkin. Oxirgi qismda javob chizmada ko‘rsatiladi va barcha hisoblash bosqichlari yonma-yon yoki telefonda chizma ostida beriladi. Har bir qismda o‘zini tekshirish savoli bor.
- **Tajriba** (`#/dars/{slug}`) — besh qadamda taxmin qilish, shakllarni o‘zgartirish, xulosa chiqarish va mustaqil misol yechish.
- **Mashqlar** (`#/mashq/{slug}`) — mavzu bo‘yicha oltita savol. “Yechimni ko‘rish” tugmasi chizmani yangilaydi va barcha bosqichlarni birdan ko‘rsatadi. To‘g‘ri javob berilganda ham shu yechim ochiladi. [Natijalar sahifasida](screenshots/trigonometriya-result-1440.png) istalgan qatorni tanlab, faqat o‘sha mashqni qayta yechish mumkin. Masalan, [3-mashq](screenshots/trigonometriya-retry-3-360.png) avvalgi javob, ishora va yechim yashirilgan holda ochiladi. “Natijalarga qaytish” ro‘yxatdagi o‘sha qatorga qaytaradi. “Takrorlash” xato qilingan, ishora olingan yoki yechimi ko‘rilgan mashqlarni ketma-ket ochadi. “Barchasini qayta yechish” barcha oltita mashqni takrorlashga imkon beradi.

Yechimdagi har bir qadam bilan chizmadagi tegishli o‘lchov bir xil raqam va rang bilan belgilanadi. Qadam ustiga sichqonchani olib boring, uni klaviaturadan tanlang yoki ekranda bosing. Bir marta bosish tanlovni saqlaydi, qayta bosish uni bekor qiladi. [Charxpalak misolida](screenshots/charxpalak-yechim.png) kabinani 0° dan 330° gacha aylantiring. Yechim ochilgach balandlik harakatga qarab o‘zgaradi. Qadamni tanlasangiz, kabina 330° ga qaytadi.

Takrorlashda har bir mashqning eng yaxshi natijasi saqlanadi. Eng yuqori natija birinchi urinishda yordamsiz berilgan to‘g‘ri javobdir. Keyingi o‘rinlarda xatoni mustaqil tuzatish, ishora yordamida javob topish va tayyor yechimni ko‘rish turadi. Mashqni tugatmay natijalarga qaytsangiz, avvalgi natija o‘zgarishsiz qoladi.

Tajriba yakunlanganda yoki barcha oltita mashqqa to‘g‘ri javob berilganda mavzu tugallangan deb hisoblanadi. Yechimni ochish to‘g‘ri javob o‘rniga o‘tmaydi. Mashqni qayta ishlab natijani yaxshilash mumkin. Vaqt chegarasi yo‘q.

## Ishga tushirish

Node.js 24.14.0 LTS va npm 11.9.0 bilan tekshirildi. Node versiyasi `.nvmrc` faylida, paket versiyalari `package-lock.json` faylida qayd etilgan.

```sh
npm ci
npm run dev
```

Terminalda ko‘rsatilgan manzilni oching. Standart manzil [localhost:5173](http://localhost:5173/#/).

| Dars | Nima o‘rganiladi | Kerakli bilim |
| --- | --- | --- |
| [Pifagor teoremasi](http://localhost:5173/#/mavzu/pifagor) | To‘rtta teng uchburchakni qayta joylash orqali a² + b² = c² ni isbotlash | To‘g‘ri burchak va kvadrat yuzi |
| [Doira yuzi](http://localhost:5173/#/mavzu/doira) | Yoylar uzunligini vatarlardan ajratish va S = πr² ni hosil qilish | Radius va aylana uzunligi |
| [Sinus va kosinus](http://localhost:5173/#/mavzu/trigonometriya) | Birlik aylanadagi nuqtani sinus va kosinus grafiklariga bog‘lash | Koordinatalar va to‘g‘ri burchakli uchburchak |

“Doira yuzi” darsida radiusni 1 dan 6 gacha uzluksiz o‘zgartiring yoki slayder yonidagi maydonga aniq qiymat kiriting. Masalan, 2,75 va 2.75 bir xil qiymatni bildiradi. ≈ belgisi natija ekranda yaxlitlanganini bildiradi. Maydonni tanlasangiz, hisoblashda ishlatilayotgan qiymat to‘liq ko‘rinadi.

Tab bilan boshqaruvni tanlang. Slayder qiymatini strelkalar bilan o‘zgartiring. Home va End tugmalari oraliq boshiga yoki oxiriga olib boradi. Telefon ekranida sariq nuqtani barmoq bilan surish mumkin. Tizimda harakatni kamaytirish yoqilsa, ijro tugmasi darhol yakuniy holatni ko‘rsatadi. Vaqt slayderi bilan oraliq holatlarni ham ko‘rish mumkin.

## Tekshirish

```sh
npm run lint
npm run typecheck
npm run test
npx playwright install chromium webkit
npm run build
npm run test:e2e
npm run profile
npm run preview
```

`npm run test:e2e` avval buildni yangilaydi. Playwright `dist/` papkasini 4173-portda Vite Preview bilan ochadi. Profil uchun 4192-port bo‘sh bo‘lishi kerak.

[Desktop katalogi](screenshots/katalog-1440.png) · [Telefon katalogi](screenshots/katalog-360.png) · [Barcha skrinshotlar](screenshots/README.md)

PowerShell orqali skrinshotlarni yangilash uchun quyidagilarni bajaring.

```powershell
$env:CAPTURE = '1'
npm run test:e2e -- --project=chromium --grep 'layout|reader and practice'
Remove-Item Env:CAPTURE
```

## Joylashtirish va saqlash

`npm run build` buyrug‘idan keyin `dist/` ichidagi barcha fayllarni tuzilishini saqlagan holda statik hostingga ko‘chiring. Server `index.html` ni ochishi kerak. Havolalar hash orqali ishlaydi, yo‘llarni serverda qayta yozish shart emas. Nisbiy manzillar tufayli loyiha ichki papkada ham ishlaydi. Faylni diskdan ikki marta bosib ochish o‘rniga HTTP orqali xizmat ko‘rsating. Source Sans 3, Source Serif 4 va KaTeX shriftlari buildga kiradi.

Har bir bo‘limning natijasi shu brauzerda alohida saqlanadi. Tajriba uchun `visual-math:v1:{slug}`, o‘qish va mashqlar uchun mos ravishda `:mavzu` va `:mashq` qo‘shimchalari ishlatiladi. Darsning qadam IDsi, parametrlari, javoblari, oxirgi yangilanish va tugallanganlik belgisi saqlanadi. Animatsiya kadrlari saqlanmaydi. Saqlash taqiqlangan bo‘lsa, joriy dars ishlashda davom etadi, lekin undan chiqilgach natijalar yo‘qolishi mumkin. “Qayta boshlash” faqat tanlangan tajribani yangilaydi. Brauzer ma’lumotlarini o‘chirish shu manzildagi barcha natijalarni o‘chiradi.

## To‘rtinchi darsni qo‘shish

1. `src/lessons/{slug}/steps.ts` ichida parametrlar turini, boshlang‘ich qiymatlarni, tekshirish funksiyasini va noyob IDli beshta qadamni yozing. Mavjud darslardagi `Config<P>` dan foydalaning.
2. Sof hisoblarni `geometry.ts` ga, ularga oid invariantlarni `geometry.test.ts` ga va javoblarni tekshirishni `assessment.ts` ga joylang. `Scene.tsx` ichida `Model<P>`, `Task`, `SvgStage` va kerakli boshqaruvlardan foydalaning. `Formula` ga faqat muallif yozgan TeX bering.
3. `index.ts` dan `lesson({ ...config, Scene, summary })` natijasini standart eksport qiling. `src/app/catalog.ts` ga dars ma’lumotlarini va `lazy(() => import('../lessons/{slug}'))` ni qo‘shing. Ilova nomi shu fayldagi `appName` orqali o‘zgaradi.
4. `Course.tsx` ichida `coursePage({Visual, chapters, problems})` ni eksport qiling. To‘rtta qism va `problems.ts` uchun oltita mashq tayyorlang. Har bir mashq uchun uchta `steps` yozing. Har bir qadamda `why` sababni, `math` hisobni ko‘rsatsin. SVG ichida mos o‘lchovlarni `Guide` bilan belgilang. `catalog.ts` dagi `Course` maydoniga dinamik import qo‘shing. `e2e/course.spec.ts` da yangi mavzu bo‘yicha to‘g‘ri javoblarni kiriting.
5. `src/app/Art.tsx` ichidagi `Thumbnail` ro‘yxatiga mos SVG qo‘shing. `e2e/layout.spec.ts` ro‘yxatini kengaytiring va yangi dars uchun yakuniy misolgacha boradigan Playwright testini yozing. Yuqoridagi tekshiruvlarni bajaring.

## Natijalar

Sinov muhiti Windows 11 Pro, Intel Core i9-14900HX, Node 24.14.0.

| Tekshiruv | Natija |
| --- | --- |
| Toza o‘rnatish, ESLint, TypeScript strict, Vite build | O‘tdi |
| Vitest va React Testing Library | 80 ta test o‘tdi |
| Playwright | 48 ta test o‘tdi. Chromium va WebKit’da uchala dars boshidan yakunigacha tekshirildi |
| Ekranlar | 360 × 800, 390 × 844, 768 × 1024 va 1440 × 900 |

Yangi bo‘limlar uchun testlar 12 ta tushuntirish, 18 ta mashq, natijalardan bitta mashqni qayta ochish, tanaffusdan so‘ng davom etish, eng yaxshi natijani saqlash va xato qilingan masalalarni takrorlashni qamrab oladi. Mashq va o‘qish bo‘limlari 360 × 800 va 1440 × 900 da boshidan oxirigacha tekshiriladi.

Matematika testlari 49 ta katet juftligini, radiusning sakkizta qiymatini, sektorlar sonining oltita variantini, asosiy burchaklarni va barcha butun graduslarda trigonometrik ayniyatni qamrab oladi. Brauzer sinovlarida kasrli radiuslar, xato javoblar, ikkinchi misol, ishora, pauza, teskari harakat, klaviatura, sensorli boshqaruv, kam harakat rejimi, qayta yuklash, ortga qaytish, darsni yangidan boshlash va saqlashdagi xatolar tekshirildi.

### 128 ta sektor bilan tezlik

`npm run profile` 1440 × 900 o‘lchamdagi oynasiz Chromium 161.0.8219.4 da production buildni ochadi. Uch soniya davomida har bir animatsiya kadrida slayderga yangi qiymat yuboradi. So‘ng qayta ijroni uch soniya kuzatadi. Quyida bitta ishga tushirishda olingan natijalar berilgan.

| Amal | O‘rtacha kadr tezligi | Kadr oralig‘ining 95-persentili |
| --- | ---: | ---: |
| Slayderni surish | 60,00 fps | 16,70 ms |
| Qayta ijro | 60,00 fps | 16,80 ms |

“Qayta boshlash” tasdiqlangandan so‘ng birinchi savol ikki `requestAnimationFrame` chaqiruvi ichida ko‘rindi. Shu oraliq 25,9 ms bo‘ldi. Bu o‘lchovlar brauzer kadr chaqiruvlariga asoslangan. Boshqa qurilmalardagi tezlik farq qilishi mumkin.

### Cheklovlar

Telefon va planshet o‘lchamlari Playwright orqali tekshirildi. Jismoniy telefon, ekran o‘quvchi dasturi va WebKit’dagi kadr tezligi sinovdan o‘tkazilmadi. O‘quvchilar bilan sinov o‘tkazilmadi. Darslarni muayyan sinfga biriktirishdan avval mahalliy matematika o‘qituvchisi bilan mazmunni tekshirish va 5–10 o‘quvchi bilan dastlabki sinov o‘tkazish tavsiya etiladi.
