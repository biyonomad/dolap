[English](README.md) | Türkçe

# Dolap

Kişisel dijital dolap ve kombin uygulaması. Statik bir web uygulaması (`index.html`, `styles.css`, `app.js`), derleme veya kurulum gerektirmez.

![Dolap ekran görüntüsü](docs/screenshot.png)

## Özellikler

- **Dolabım:** Fotoğraftan parça ekleme, otomatik arka plan temizleme, elle düzeltme fırçası, toplu ekleme
- **Kumaş:** Etiket fotoğrafından lif oranı ve bakım talimatı okuma
- **Kombin panosu:** Sürükle, büyüt, döndür, kendi boydan fotoğrafın üstünde dene
- **Kombinlerim:** Kayıtlı kombinler ve giyim geçmişi
- **Stilist:** Duruma ve havaya göre dolabından kombin önerisi
- **Tarz analizi:** İstatistikler ve AI tarz profili
- **Alışveriş:** İstek listesi, fiyat takibi, indirim radarı

## Çalıştırma

```bash
python3 -m http.server 8080
# tarayıcıda http://localhost:8080
```

Tarayıcıda açıldığında veriler IndexedDB ile cihazda saklanır.

## Not

Arayüz İngilizce ve Türkçe sunulur. Dil tarayıcı ayarından seçilir, üst şeritteki TR/EN düğmesiyle (ya da adreste `?lang=en` / `?lang=tr` ile) değiştirilir. Çeviriler `i18n.js` dosyasındadır. AI'nın ürettiği metinler (parça etiketleri, tarz profili, kombin önerileri) şimdilik Türkçe yazılıyor.


Uygulama Claude artifact çalışma ortamı için yazıldı. Orada bulut kaydı, AI etiketleme/öneri ve Mac masaüstü özellikleri (Apple arka plan kesimi, linkten ürün getirme, fiyat takibi) açılır. Bu ortamın dışında AI ve Mac özellikleri devre dışı kalır, dolap ve pano yerel olarak çalışmaya devam eder.

## Lisans

MIT, ayrıntı için `LICENSE` dosyasına bak.
