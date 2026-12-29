# Şərur restoranının menyusu

React və Vite ilə hazırlanmış üçdilli menyu. Səbət, sevimlilər və dil seçimi həmin brauzerdə saxlanılır. “Ofisianta göstər” düyməsi sifariş siyahısını ekranda açır. Mətbəxə məlumat göndərilmir və ödəniş tutulmur.

![Şərur restoranının şəkilli menyusu](docs/preview.jpg)

## İşə salmaq

Layihə qovluğunda Node.js 24 və npm ilə bu əmrləri icra edin.

```sh
npm ci
npm run dev
```

Testləri `npm test` ilə, istehsal üçün yığımı `npm run build` ilə başladın. Hazır sayt `dist/` qovluğuna yazılır.

## Menyunu yeniləmək

Yeməklər, qiymətlər, tərkib, “Populyar” və “Vegetarian” nişanları nümunədir. Müştərilərə təqdim etməzdən əvvəl onları restoranın təsdiq etdiyi məlumatlarla əvəz edin.

- [src/data/menu.js](src/data/menu.js) faylında hər yeməyin adı və tərkibi `az`, `en` və `ru` üçün ayrıca göstərilir. `price` manatla yazılır.
- [public/images/menu](public/images/menu) qovluğuna yeməyin `id` dəyərinə uyğun WebP faylı yerləşdirin. Məsələn, `sah-plov.webp`. Mövcud yeməyin qiymətini dəyişəndə onun identifikatorunu saxlayın ki, səbətdəki seçimlər itməsin.
- [src/data/translations.js](src/data/translations.js) faylında kateqoriya adlarını və interfeys mətnlərini dəyişə bilərsiniz.
- `category` əsas bölməni təyin edir. Pendir assortisi kimi iki bölmədə görünən yeməklər üçün əlavə bölməni `alsoIn` siyahısına yazın. Çaylar yalnız `tea`, digər içkilər `drinks`, kabab assortisi isə `grill` bölməsindədir. Alternativ axtarış sözləri `aliases` siyahısına yazılır.
- [src/components](src/components) qovluğunda başlıq, menyu, səbət və ortaq elementlər ayrılıb. Ümumi üslublar [src/styles](src/styles), seçimlərin saxlanması [src/hooks](src/hooks), axtarış və hesablamalar [src/utils](src/utils) qovluğundadır.

[Şəkillər üçün istifadə edilən mətnlər](docs/images.md)

Yerli yeməkləri seçərkən [Azərbaycan Turizm Bürosunun Naxçıvan bələdçisindən](https://azerbaijan.travel/naxcivan-metbexinin-teamlarini-dadin) və [Naxçıvanın milli mətbəxi haqqında məlumatdan](https://nculture.gov.az/milli-m-tb-x) istifadə olunub.
