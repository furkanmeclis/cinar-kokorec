# Menü API modeli

Sitenin beklediği menü verisi. Kaynak bugün `src/data/menu.json`; ileride Laravel uygulaması aynı biçimi üretecek.

- Tipler: `src/types/menu.ts`
- Örnek çıktı: `/api/menu.json`
- Denetim: `node scripts/check-menu.mjs <adres ya da dosya> src/data/menu.json`

Denetim biçimi, fiyat metnini, kategori sayılarını ve yayındaki ürün adreslerinin korunduğunu kontrol eder. İkinci parametre verilmezse adres kontrolü atlanır.

## Uç nokta

`GET /api/menu`: herkese açık, salt okunur, oturumsuz, `application/json`. Inertia sayfaları aynı veriyi `menu` prop'u olarak alır; ikisi de tek bir sınıftan üretilmeli.

```jsonc
{
  "branches": {
    "duacinari": {                      // anahtar = id = adresteki şube
      "id": "duacinari",
      "name": "Duaçınarı Şubesi",
      "shortName": "Duaçınarı",
      "subtitle": "Yıldırım / Bursa",
      "address": "Şükraniye, Ankara Yolu Cd. No:258, 16270 Yıldırım/Bursa",
      "postalAddress": { "street": "…", "locality": "Yıldırım", "region": "Bursa", "postalCode": "16270" },
      "phone": "0224 363 20 42",
      "phoneHref": "tel:02243632042",
      "email": "…",
      "heroImage": "/assets/menu/branches/duacinari.jpg",
      "mapUrl": "https://…",
      "badge": "Merkez Şube • 1991",
      "categories": [
        { "slug": "kokorecler", "name": "Kokoreç & Midye", "tagline": "…", "image": "/assets/…", "count": 11 }
      ],
      "items": [
        {
          "id": "duacinari-28",
          "title": "Yarım Ekmek",               // kartta görünen kısa ad
          "slug": "yarim-ekmek-kokorec",        // adres
          "fullName": "Yarım Ekmek Kokoreç",    // sayfa başlığı ve Google
          "category": "kokorecler",
          "categoryName": "Kokoreç & Midye",
          "price": 330,
          "priceFormatted": "330 ₺",
          "description": "…",
          "image": "/assets/…",
          "isFavorite": false
        }
      ]
    }
  }
}
```

## Kurallar

1. Sıra anlamlıdır. `branches`, `categories` ve `items` paneldeki sırayla gelir. İlk şube ana şubedir; anasayfadaki öne çıkan ürünler ondan alınır.
2. `price` sayıdır, TL cinsindendir. Metin olarak ("330.00") gönderilmez.
3. `priceFormatted`, `count`, `categoryName` ve `phoneHref` saklanmaz, hesaplanır. Tam sayı `330 ₺`, kuruşlu `1.250,50 ₺`.
4. `slug` şube içinde tektir ve yayınlandıktan sonra değişmez; ürünün adı değişse de aynı kalır. Aynı ürün iki şubede aynı slug'ı taşır, diğer şubedeki fiyat bununla bulunur.
5. `id` tüm şubelerde tektir ve değişmez. Yeni ürünlerde biçim serbesttir.
6. Pasif ürün, ürünü kalmayan kategori, pasif şube ve yayında hiç ürünü kalmayan şube çıktıda yer almaz. Pasif ürünün sayfası 404 döner, slug'ı başka ürüne verilmez.
7. `description` ve `tagline` boş metin olabilir, `null` olamaz. Diğer metinler doludur.
8. Görseller kök yolu (`/…`) ya da `https://` ile başlar.

## Önerilen tablolar

- `menu_branches`: slug, name, short_name, subtitle, address, street, locality, region, postal_code, phone, email, hero_image, map_url, badge, position, is_active
- `menu_categories`: branch_id, slug, name, tagline, image, position; `unique(branch_id, slug)`
- `menu_items`: public_id (unique), branch_id, category_id, title, full_name, slug, description, price, image, is_favorite, is_active, position; `unique(branch_id, slug)`

Ürün her şubede ayrı satırdır. Bugünkü veride aynı ürünün fotoğrafı, açıklaması ve kategorisi şubeye göre değişiyor; örneğin köfte ekmek Duaçınarı'nda kebaplarda, Özlüce'de kokoreçlerde.

İlk kayıtlar `src/data/menu.json` dosyasından, `id` ve `slug` korunarak alınır. Aktarım ikinci kez çalışınca kopya üretmez ve paneldeki değişiklikleri ezmez.

## Panelde gerekenler

- Şube sekmeleri; her şubede kategori ve ürün listesi, sıralama, arama
- Listeden hızlı fiyat değiştirme, aktif/pasif ve favori anahtarı
- Ürün formu: kısa ad, tam ad, kategori, açıklama, fiyat, fotoğraf. Slug yalnızca okunur gösterilir
- Ürünü diğer şubeye kopyalama (aynı slug ile)
- Silme yerine pasife alma

## Siteyi Laravel + Inertia'ya taşırken

- Çerçeveye bağlı iki dosya var: `src/lib/content.ts` (veri) ve `src/lib/navigation.tsx` (bağlantı, adres). Aynı dışa aktarımlarla yeniden yazılırlar, bileşenler değişmez.
- `pushPath` sayfa yüklemeden adresi değiştirir; sepet ve kaydırma yeri korunmalı, `usePathname` yeni adresi vermeli.
- Sayfa adresleri aynı kalır: `/`, `/menu/`, `/menu/{şube}/`, `/menu/{şube}/{ürün}/`, `/iletisim/`, `/hakkimizda/`, `/galeri/`. `/menu/?sube=ozluce` yönlendirmesi de korunur.
- SEO için başlık, açıklama, canonical, OG etiketleri ve JSON-LD ilk HTML yanıtında bulunmalı. Inertia SSR Node ister; Node yoksa bunlar blade içinde PHP ile yazılır, ayrıca ürün adı, fiyatı, açıklaması ve menü bağlantıları `<noscript>` dışında, React'in yerini alacağı düz HTML olarak basılır.
- Üretilecek metin ve şemaların kuralı `src/lib/menu.ts` ve `src/lib/seo.ts` içindedir. Doğru çıktı örneği, build sonrası `out/` altındaki HTML'dir.
- `sitemap.xml`, `robots.txt` ve `llms.txt` veritabanından üretilir.
