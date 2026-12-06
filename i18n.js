/* Lightweight UI translation layer. Turkish is the source language of the UI.
   Internal data values (categories, seasons, formality keys) stay Turkish so saved data is never affected;
   only text shown on screen is translated. Add a new language by adding a table like EN below. */
(function () {
  const q = new URLSearchParams(location.search);
  let lang = q.get('lang');
  try {
    if (lang) localStorage.setItem('dolap.lang', lang);
    else lang = localStorage.getItem('dolap.lang');
  } catch (e) {}
  if (lang !== 'tr' && lang !== 'en') {
    const tr = (navigator.language || '').toLowerCase().startsWith('tr');
    lang = window.claude || tr ? 'tr' : 'en';
  }
  window.DOLAP_LANG = lang;
  document.documentElement.lang = lang;

  const EN = [
    ['+ Boydan fotoğraf ekle', '+ Add full-body photo'],
    ['+ Fotoğraf ekle', '+ Add photo'],
    ['+ Lif ekle', '+ Add fiber'],
    ['+ Parça ekle', '+ Add piece'],
    ['+ İstek ekle', '+ Add wish'],
    ['30°C, tersten ütü…', '30°C, iron inside out…'],
    ['AI açık', 'AI on'],
    ['AI kapalı', 'AI off'],
    ['AI bu görünümde kullanılamıyor (Claude içinde aç)', 'AI is not available in this view (open inside Claude)'],
    ['AI eklenecek uygun parça bulamadı.', 'AI could not find a suitable piece to add.'],
    ['AI ile doldur', 'Fill with AI'],
    ['AI tarz profili henüz yok', 'No AI style profile yet'],
    ['AI yanıt vermedi', 'AI did not respond'],
    ['AI şu an yoğun, biraz sonra tekrar dene', 'AI is busy right now, try again in a moment'],
    ['AI düşünüyor…', 'AI is thinking…'],
    ['AI: tamamla', 'AI: complete'],
    ['Ad', 'Name'],
    ['Adsız parça', 'Unnamed piece'],
    ['Akşam yemeği', 'Dinner'],
    ['Aldım', 'Bought it'],
    ['Almayı düşündüğün ürünleri ekle. AI dolabına uyup uymadığını söyler, fiyatı düşünce haber verir.', 'Add items you are thinking of buying. AI tells you whether they fit your wardrobe and notifies you when the price drops.'],
    ['Alt', 'Bottom'],
    ['Alışveriş ve indirim', 'Shopping & sales'],
    ['Apple ile kes', 'Cut with Apple'],
    ['Apple kesim motoru hazırlanıyor, ilk seferde 1 dakika sürebilir', 'Preparing the Apple cutout engine, the first run can take a minute'],
    ['Apple kesim motoru kullanıldı. Gerekirse Sil / Geri getir fırçasıyla düzelt.', 'Apple cutout engine used. Fix it with the Erase / Restore brush if needed.'],
    ['Apple kesim motoru çalışıyor…', 'Apple cutout engine is running…'],
    ['Apple kesimi çalışmadı (Xcode komut satırı araçları ve macOS 14+ gerekir). Otomatik yöntem kullanılıyor.', 'Apple cutout did not run (needs Xcode command line tools and macOS 14+). Using the automatic method.'],
    ['Apple kesimi uygulandı.', 'Apple cutout applied.'],
    ['Ara: renk, marka, kumaş…', 'Search: color, brand, fabric…'],
    ['Arka plan ayırt edilemedi. Hassasiyeti artır ya da fırçayla sil.', 'Could not tell the background apart. Increase sensitivity or erase with the brush.'],
    ['Arka plan ayırt edilemedi.', 'Could not tell the background apart.'],
    ['Arka plan temizlenir, panoda kıyafetleri üstünde dener gibi dizebilirsin.', 'The background is removed, so you can arrange clothes on the board as if trying them on.'],
    ['Arka planı temizle', 'Remove background'],
    ['Arka plan', 'Background'],
    ['Stüdyo fonu (düz yerleşim)', 'Studio backdrop (flat layout)'],
    ['Arkaya', 'Send back'],
    ['Ayakkabı', 'Shoes'],
    ['Aç', 'Open'],
    ['Bak', 'View'],
    ['Bakım talimatı', 'Care instructions'],
    ['Beden', 'Size'],
    ['Ben', 'Me'],
    ['Boydan fotoğrafların. Panoda kıyafetleri bunların üstünde denersin.', 'Your full-body photos. You try clothes on over them on the board.'],
    ['Boydan fotoğrafını ekle', 'Add your full-body photo'],
    ['Bu cihazda kayıtlı', 'Saved on this device'],
    ['Bu filtreyle eşleşen parça yok.', 'No pieces match this filter.'],
    ['Bu kategoride parça yok.', 'No pieces in this category.'],
    ['Bu sefer tarzına uyan bir şey çıkmadı.', 'Nothing matching your style this time.'],
    ['Bu ürün dolabıma uyar mı?', 'Does this fit my wardrobe?'],
    ['Bu görünüm veri saklamaya izin vermiyor', 'This view does not allow data storage'],
    ['Bugün giydim', 'Wore it today'],
    ['Bugün giyildi olarak işaretlendi', 'Marked as worn today'],
    ['Bulut kaydı bu görünümde açık değil', 'Cloud saving is not enabled in this view'],
    ['Bulut kaydı bu görünümde açık değil; eklediklerin bu cihazda saklanıyor.', 'Cloud saving is not enabled in this view; what you add is stored on this device.'],
    ['Bulutta kayıtlı', 'Saved in the cloud'],
    ['Bununla kombin öner', 'Suggest an outfit with this'],
    ['Dar ve açık renk kıyafet giy ki panodaki parçalar üstüne oturabilsin.', 'Wear fitted, light-colored clothes so the pieces on the board sit well on you.'],
    ['Davet/düğün', 'Party/wedding'],
    ['Depolama dolu, birkaç parça sil', 'Storage is full, delete a few pieces'],
    ['Desen', 'Pattern'],
    ['Devam', 'Continue'],
    ['Diğer', 'Other'],
    ['Dolaba git', 'Go to wardrobe'],
    ['Dolabım', 'My wardrobe'],
    ['Dolabımda', 'In my wardrobe'],
    ['Dolabın boş, ilk parçayı ekle', 'Your wardrobe is empty, add your first piece'],
    ['Dolabına taşındı', 'Moved to your wardrobe'],
    ['Dolabındaki parçalardan, duruma ve havaya göre kombin önerileri.', 'Outfit suggestions from your own wardrobe, based on occasion and weather.'],
    ['Dolabından parça sürükle', 'Drag pieces from your wardrobe'],
    ['Dolabının sayılarla hali ve AI ile çıkarılan tarz profilin.', 'Your wardrobe in numbers and your AI-generated style profile.'],
    ['Dolap açılıyor…', 'Opening wardrobe…'],
    ['Dolapta ara', 'Search wardrobe'],
    ['Dolapta eksik:', 'Missing in your wardrobe:'],
    ['Dolabınla karşılaştırılıyor…', 'Comparing with your wardrobe…'],
    ['Durumu seç, öneri al', 'Pick an occasion, get suggestions'],
    ['Durum', 'Occasion'],
    ['Düz bir duvar önünde, tam karşıdan, kollar gövdeden hafif açık dur. Telefon göğüs hizasında olsun.', 'Stand in front of a plain wall, facing the camera, arms slightly away from your body. Hold the phone at chest height.'],
    ['Düzenle', 'Edit'],
    ['Dış giyim', 'Outerwear'],
    ['En az 5 parça ekledikten sonra', 'After adding at least 5 pieces,'],
    ['En az giyilen', 'Least worn'],
    ['En temiz kesim için iPhone\'da fotoğrafta kendine basılı tut, "Kopyala" de, burada ⌘V ile yapıştır. Mac uygulamasında Apple\'ın kesim motoru zaten otomatik çalışır.', 'For the cleanest cutout, press and hold the subject in the photo on iPhone, tap "Copy", then paste here with ⌘V. In the Mac app, Apple\'s cutout engine already runs automatically.'],
    ['En yeni', 'Newest'],
    ['En çok giydiklerin', 'Your most worn'],
    ['En çok giyilen', 'Most worn'],
    ['Etiket okunamadı, daha yakından ve net çek.', 'Could not read the label, take a closer, sharper photo.'],
    ['Etiketten kumaş oku', 'Read fabric from label'],
    ['Fiyat (€)', 'Price (€)'],
    ['Fiyat takibi ve radar için üstteki "Mac özelliklerini aç"a bas.', 'For price tracking and the radar, press "Enable Mac features" at the top.'],
    ['Fiyat takibi, linkten ürün getirme ve indirim radarı Mac uygulamasında çalışır (mağaza sayfalarını tarayıcı içinden okumak mümkün değil). İstek listesi ve', 'Price tracking, fetching products from links and the sale radar work in the Mac app (store pages cannot be read from inside the browser). The wishlist and'],
    ['Fiyatlar güncel, yeni indirim yok', 'Prices are up to date, no new sales'],
    ['Fiyatlar kontrol ediliyor', 'Checking prices'],
    ['Fiyatları kontrol et', 'Check prices'],
    ['Fotoğraf seç', 'Choose photo'],
    ['Fotoğraf çek ya da mağaza görselini yapıştır. Arka plan otomatik temizlenir, AI kategori, renk ve tarzı doldurur.', 'Take a photo or paste a store image. The background is removed automatically and AI fills in category, color and style.'],
    ['Fotoğrafsız ekle', 'Add without photo'],
    ['Fotoğrafı buraya sürükle', 'Drag the photo here'],
    ['Fotoğrafı değiştir', 'Change photo'],
    ['Fotoğrafın eklendi', 'Photo added'],
    ['Fotoğrafım', 'My photo'],
    ['Fırça boyutu', 'Brush size'],
    ['Geri al', 'Undo'],
    ['Geri getir', 'Restore'],
    ['Getir', 'Fetch'],
    ['Geçerli bir link yapıştır', 'Paste a valid link'],
    ['Giydim +1', 'Wore it +1'],
    ['Giydim', 'Wore it'],
    ['Giyim başı en pahalılar', 'Highest cost per wear'],
    ['Giyim kaydedildi', 'Wear logged'],
    ['Görsel açılamadı', 'Could not open the image'],
    ['Görsel boş geldi', 'The image came back empty'],
    ['Görsel dosyası bulunamadı. Görseli kopyalayıp yapıştırmayı dene.', 'Image file not found. Try copying the image and pasting it.'],
    ['Görsel indirilemedi', 'Could not download the image'],
    ['Görsel indiriliyor…', 'Downloading image…'],
    ['Görsel okunamadı', 'Could not read the image'],
    ['Görsel zaten dekupe, olduğu gibi kullanılabilir.', 'The image is already cut out and can be used as is.'],
    ['Gün ışığında, yukarıdan, gölgesiz çek. Parçanın tamamı kadrajda olsun.', 'Shoot in daylight, from above, without shadows. Keep the whole piece in frame.'],
    ['Günlük', 'Casual'],
    ['Güçlü yanların', 'Your strengths'],
    ['Hedef fiyat (€)', 'Target price (€)'],
    ['Henüz giyilmedi', 'Not worn yet'],
    ['Henüz kombin yok', 'No outfits yet'],
    ['Henüz kumaş bilgisi yok. Parça ekranında etiketin fotoğrafını okut.', 'No fabric data yet. Scan the label photo on a piece\'s screen.'],
    ['Henüz sonuç yok.', 'No results yet.'],
    ['Hepsi en az bir kez giyilmiş.', 'Every piece has been worn at least once.'],
    ['Hiç giyilmeyenler (', 'Never worn ('],
    ['Hiç silme', 'Never erase'],
    ['Hazırsın:', 'You are ready:'],
    ['Kaldır', 'Remove'],
    ['Kapat', 'Close'],
    ['Kategori', 'Category'],
    ['Kaydedildi', 'Saved'],
    ['Kaydedilemedi', 'Could not save'],
    ['Kaydet', 'Save'],
    ['Kaydettiğin kombinler ve giyim geçmişin.', 'Your saved outfits and wear history.'],
    ['Kaç öneri', 'How many suggestions'],
    ['Kaçınman gerekenler', 'What to avoid'],
    ['Kesimi düzelt', 'Fix cutout'],
    ['Kombin ara', 'Search outfits'],
    ['Kombin kaydedildi', 'Outfit saved'],
    ['Kombin panosu', 'Outfit board'],
    ['Kombin silindi', 'Outfit deleted'],
    ['Kombin öner', 'Suggest outfits'],
    ['Kombini düzenle', 'Edit outfit'],
    ['Kombini kaydet', 'Save outfit'],
    ['Kombinlerim', 'My outfits'],
    ['Kopyala', 'Duplicate'],
    ['Kumaş içeriği', 'Fabric content'],
    ['Kurulum başlatılamadı', 'Could not start installation'],
    ['Link yapıştır, ürün görseli, fiyatı ve kumaşı otomatik gelir.', 'Paste a link and the product image, price and fabric are filled in automatically.'],
    ['Linki olan istek yok', 'No wishes with a link'],
    ['Linkleri kaydet', 'Save links'],
    ['Linkten getirme için üstte "Mac özelliklerini aç"a bas.', 'To fetch from a link, press "Enable Mac features" at the top.'],
    ['Linkten getirme için Mac uygulamasında tam erişim gerekiyor. Görseli kopyala-yapıştır yöntemiyle ekleyebilirsin.', 'Fetching from a link needs full access in the Mac app. You can add the image by copy and paste instead.'],
    ['Linkten otomatik getirme Mac uygulamasında çalışır. Burada görseli kopyala-yapıştır, sayfa metnini aşağıya yapıştır.', 'Automatic fetching from a link works in the Mac app. Here, paste the image and paste the page text below.'],
    ['Mac uygulaması olarak kur', 'Install as Mac app'],
    ['Mac uygulamasında tam erişim gerekiyor', 'Full access is needed in the Mac app'],
    ['Mac uygulamasını aç', 'Open Mac app'],
    ['Mac özelliklerini aç', 'Enable Mac features'],
    ['Mac: tam erişim', 'Mac: full access'],
    [' · Apple kesim', ' · Apple cutout'],
    ['Marka', 'Brand'],
    ['Mağaza', 'Store'],
    ['Nereye?', 'Where to?'],
    ['Not (isteğe bağlı)', 'Note (optional)'],
    ['Not', 'Note'],
    ['Ofis', 'Office'],
    ['Otomatik hassasiyet', 'Automatic sensitivity'],
    ['Otomatik yeniden', 'Re-run automatic'],
    ['Panoda aç', 'Open on board'],
    ['Panoya ekle', 'Add to board'],
    ['Panoya git', 'Go to board'],
    ['Parça ekle', 'Add piece'],
    ['Parça', 'Piece'],
    ['Radar Mac uygulamasında tam erişimle çalışır', 'The radar works with full access in the Mac app'],
    ['Rahat', 'Relaxed'],
    ['Renkler', 'Colors'],
    ['Resmiyet', 'Formality'],
    ['Sayfa alınamadı (mağaza erişimi engellemiş olabilir)', 'Could not fetch the page (the store may have blocked access)'],
    ['Sayfalar okunamadı: ', 'Pages could not be read: '],
    ['Sezon', 'Season'],
    ['Seçiliyi kaldır', 'Remove selected'],
    ['Silindi', 'Deleted'],
    ['Sil', 'Delete'],
    ['Smart casual', 'Smart casual'],
    ['Stilist bunlara öncelik verir.', 'The stylist prioritizes these.'],
    ['Stilist sadece senin dolabındaki parçaları kullanır, az giydiklerine öncelik verir.', 'The stylist only uses pieces from your wardrobe and prioritizes the ones you wear less.'],
    ['Stilist dolabını inceliyor…', 'The stylist is going through your wardrobe…'],
    ['Stilistin çalışması için en az bir üst, bir alt ve bir ayakkabı gerekli.', 'The stylist needs at least one top, one bottom and one pair of shoes.'],
    ['Stilist', 'Stylist'],
    ['Sürükle, büyüt, döndür. Fotoğrafını seçersen üstünde dener gibi görürsün.', 'Drag, scale, rotate. If you pick your photo, you see the clothes as if you were wearing them.'],
    ['Sıcaklık (°C)', 'Temperature (°C)'],
    ['Sırala', 'Sort'],
    ['Takip ettiğin mağazaların indirim sayfalarını ekle. Radar bu sayfaları tarar, tarz profiline ve dolabına uyan ürünleri seçer. Mac uygulamasında açıkken 6 saatte bir kendiliğinden çalışır ve bildirim gönderir.', 'Add the sale pages of stores you follow. The radar scans these pages and picks products that fit your style profile and wardrobe. While the Mac app is open it runs by itself every 6 hours and sends a notification.'],
    ['Tam erişim açık: Apple kesim, link getirme ve fiyat takibi hazır', 'Full access on: Apple cutout, link fetching and price tracking are ready'],
    ['Tam erişim gerekli', 'Full access required'],
    ['Tarz analizi', 'Style analysis'],
    ['Tarz analizini güncelle', 'Update style analysis'],
    ['Tarz etiketleri', 'Style tags'],
    ['Tarz profilin güncellendi', 'Style profile updated'],
    ['Tarzına göre indirim radarı', 'Sale radar based on your style'],
    ['Tarzına uyanlar seçiliyor…', 'Picking the ones that fit your style…'],
    ['Toplu ekleme: ', 'Bulk add: '],
    [' işleniyor. Kesim ve etiketleme otomatik, sonra her parçayı açıp düzeltebilirsin.', ' processing. Cutout and tagging are automatic, then you can open each piece and fix it.'],
    ['Toplu ekle', 'Bulk add'],
    ['Toplu fotoğraf ekle', 'Add photos in bulk'],
    ['Tüm parçaların, kesilmiş ve etiketlenmiş halde.', 'All your pieces, cut out and tagged.'],
    ['Tümü', 'All'],
    ['Tür', 'Type'],
    ['Uygun kombin çıkmadı, farklı bir durum dene', 'No suitable outfit came up, try a different occasion'],
    ['Varsayılan yap', 'Make default'],
    ['Varsayılan', 'Default'],
    ['Veri bağlantısı kesildi. Sayfayı daha sonra yeniden aç.', 'Data connection lost. Reopen the page later.'],
    ['Veri yok', 'No data'],
    ['Verine ulaşılamıyor, bağlantını kontrol et. Gelince kendiliğinden yüklenecek.', 'Cannot reach your data, check your connection. It will load by itself when it is back.'],
    ['Ya da ürün linki', 'Or a product link'],
    ['Yağmurlu', 'Rainy'],
    [', yağmurlu', ', rainy'],
    ['Yeni kombin', 'New outfit'],
    ['Yeni pano', 'New board'],
    ['Yeni parça', 'New piece'],
    ['Yeniden hesaplandı.', 'Recalculated.'],
    ['Yükleniyor…', 'Loading…'],
    ['Yüzde', 'Percent'],
    ['Zaman aşımı', 'Timed out'],
    ['Çanta', 'Bag'],
    ['Aksesuar', 'Accessories'],
    ['Çevir', 'Flip'],
    ['Önce Dolabım sekmesinden parça ekle.', 'First add pieces from the My wardrobe tab.'],
    ['Önce birkaç parça ekle', 'Add a few pieces first'],
    ['Önce en az 3 parça ekle', 'Add at least 3 pieces first'],
    ['Önce indirim sayfası linki ekle', 'Add a sale page link first'],
    ['Önce panoya parça ekle', 'Add pieces to the board first'],
    ['Öne', 'Bring forward'],
    ['Ürün görseli bulunamadı. Görseli kopyalayıp buraya yapıştır.', 'Product image not found. Copy the image and paste it here.'],
    ['Ürün görseli eklendi', 'Product image added'],
    ['Ürün linki', 'Product link'],
    ['Ürün sayfası metni (isteğe bağlı: kumaş, fiyat, marka buradan okunur)', 'Product page text (optional: fabric, price and brand are read from it)'],
    ['Ürün sayfasında ⌘A ⌘C yapıp buraya yapıştırabilirsin', 'On the product page you can press ⌘A ⌘C and paste it here'],
    ['Ürün', 'Product'],
    ['Üst', 'Top'],
    ['ör. Cuma ofis', 'e.g. Friday office'],
    ['ör. beyaz deri sneaker', 'e.g. white leather sneakers'],
    ['ör. oxford gömlek', 'e.g. oxford shirt'],
    ['ör. rahat ama derli toplu, siyah olmasın', 'e.g. relaxed but neat, not black'],
    ['ör. smart casual', 'e.g. smart casual'],
    ['İndirim radarı: ', 'Sale radar: '],
    ['İndirim sayfası linkleri (her satıra bir tane)', 'Sale page links (one per line)'],
    ['İndirimde arayacağın şeyler', 'Things to look for on sale'],
    ['İndirimde!', 'On sale!'],
    ['İndirimde', 'On sale'],
    ['İndirim!', 'Sale!'],
    ['İndirim:', 'Sale:'],
    ['İpucu: tekerlek ile ölçekle, Shift ile serbest döndür, Delete ile sil.', 'Tip: scroll to scale, hold Shift to rotate freely, press Delete to remove.'],
    ['İstek listen boş', 'Your wishlist is empty'],
    ['İstek listen, fiyat takibi ve tarzına uyan indirimler.', 'Your wishlist, price tracking and sales that fit your style.'],
    ['İstek listesine ekle', 'Add to wishlist'],
    ['İstek listesine', 'To wishlist'],
    ['İstek listesi', 'Wishlist'],
    ['İzin verilmedi, tarayıcı içi yöntemler kullanılacak', 'Permission not granted, in-browser methods will be used'],
    ['Şimdi tara', 'Scan now'],
    ['Şık', 'Smart'],
    ['Mağaza sitesindeki ürün görseline sağ tıklayıp "Görseli kopyala" da olur.', 'You can also right-click the product image on the store site and choose "Copy image".'],
    ['ya da seç, ya da ⌘V ile yapıştır.', 'or choose, or paste with ⌘V.'],
    ['ya da üstüne tıkla', 'or click it'],
    ['Çok parça mı var?', 'Lots of pieces?'],
    ['ile hepsini bir kerede seç, gerisini uygulama yapar.', 'to pick them all at once, the app does the rest.'],
    ['ile tarz profilini, renk paletini ve eksiklerini çıkar. İndirim radarı ve Stilist bu profili kullanır.', 'to generate your style profile, color palette and gaps. The sale radar and the Stylist use this profile.'],
    [' yukarıdaki "Tarz analizini güncelle" ile tarz profilini, renk paletini ve eksiklerini çıkar. İndirim radarı ve Stilist bu profili kullanır.', ' use "Update style analysis" above to generate your style profile, color palette and gaps. The sale radar and the Stylist use this profile.'],
    ['eklediklerin bu cihazda saklanıyor.', 'what you add is stored on this device.'],
    ['eklediklerin sayfa kapanınca gider.', 'what you add disappears when the page closes.'],
    ['giyim kaydı.', 'wear log.'],
    ['"uyar mı?" kontrolü burada da çalışır.', '"does it fit?" check also work here.'],
    ['kontrolü burada da çalışır.', 'check also works here.'],
    ['fırçasıyla temizle, yanlış silinen yeri', 'brush to clean up, and restore a wrongly erased area'],
    ['uygun ürün bulundu.', 'matching products found.'],
    ['Okunamayan: ', 'Unreadable: '],
    [' parça eklendi', ' pieces added'],
    [' kez giyildi', ' times worn'],
    [' parça, ', ' pieces, '],
    [' kombin.', ' outfits.'],
    ['· giyim başı', '· per wear'],
    ['Eksikleri parça ekranında', 'Add missing ones on the piece screen'],
    ['parçanın kumaş bilgisi var.', 'pieces have fabric data.'],
    [', 100 olmalı', ', must add up to 100'],
    ['taranıyor…', 'scanning…'],
    ['Panoda bir kombin kur ya da Stilist\'ten öneri al, sonra kaydet.', 'Build an outfit on the board or get suggestions from the Stylist, then save it.'],
    ['Kombinleri "Giydim" ile işaretledikçe burası dolar.', 'This fills up as you mark outfits with "Wore it".'],
    ['Elbise/Tulum', 'Dress/Jumpsuit'],
    ['Parçayı düz ve kıyafetle zıt renkli bir zemine ser (açık renk kıyafete koyu zemin).', 'Lay the piece flat on a background that contrasts with the clothing (dark background for light clothes).'],
    ['İyi sonuç için', 'For best results'],
    ['https://… ürün sayfası', 'https://… product page'],
    ['lacivert, beyaz', 'navy, white'],
    ['düz, çizgili…', 'plain, striped…'],
    ['minimal, klasik, sportif…', 'minimal, classic, sporty…'],
    ['ilkbahar', 'spring'], ['yaz', 'summer'], ['sonbahar', 'autumn'], ['kış', 'winter'],
    ['parça', 'pieces'], ['kombin', 'outfits'], ['dolap değeri', 'wardrobe value'],
    ['en az bir kez giyilen', 'worn at least once'], ['sentetik lif oranı', 'synthetic fiber share'],
    ['Fotoğrafım', 'My photo']
  ];

  const exact = new Map();
  const subs = [];
  for (const [k, v] of EN) {
    exact.set(k.trim(), v.trim());
    if (k.length >= 8) subs.push([k, v]);
  }
  subs.sort((a, b) => b[0].length - a[0].length);

  const CATEN = { 'Üst': 'Top', 'Alt': 'Bottom', 'Elbise/Tulum': 'Dress/Jumpsuit', 'Dış giyim': 'Outerwear', 'Ayakkabı': 'Shoes', 'Çanta': 'Bag', 'Aksesuar': 'Accessories', 'Diğer': 'Other' };
  const RULES = [
    [/^(Üst|Alt|Elbise\/Tulum|Dış giyim|Ayakkabı|Çanta|Aksesuar|Diğer)(?= · |$)/, (m, c) => CATEN[c]],
    [/(\d+) parça, (\d+) kombin\./, (m, a, b) => a + (a === '1' ? ' piece, ' : ' pieces, ') + b + (b === '1' ? ' outfit.' : ' outfits.')],
    [/(\d+) kombin, toplam (\d+) giyim kaydı\./, (m, a, b) => a + (a === '1' ? ' outfit, ' : ' outfits, ') + b + (b === '1' ? ' wear logged.' : ' wears logged.')],
    [/\(toplam %(\d+)/, (m, a) => '(total ' + a + '%'],
    [/^Hedef: /, () => 'Target: '],
    [/^Uyum (\d+)\/100/, (m, a) => 'Fit ' + a + '/100'],
    [/^(\d+) kez giyildi/, (m, a) => a + (a === '1' ? ' time worn' : ' times worn')]
  ];

  function T(s) {
    if (lang === 'tr' || typeof s !== 'string' || !s) return s;
    const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    if (!core) return s;
    if (exact.has(core)) return lead + exact.get(core) + trail;
    let out = s;
    for (const [re, f] of RULES) out = out.replace(re, f);
    for (const [k, v] of subs) if (out.includes(k)) out = out.split(k).join(v);
    return out;
  }
  window.DOLAP_T = T;

  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'NOSCRIPT']);
  function doNode(n) {
    if (n.nodeType === 3) {
      if (n.parentNode && SKIP.has(n.parentNode.nodeName)) return;
      const t = T(n.nodeValue);
      if (t !== n.nodeValue) n.nodeValue = t;
    } else if (n.nodeType === 1) {
      for (const a of ATTRS) {
        if (n.hasAttribute(a)) {
          const v = n.getAttribute(a), t = T(v);
          if (t !== v) n.setAttribute(a, t);
        }
      }
      if (!SKIP.has(n.nodeName)) for (const c of n.childNodes) doNode(c);
    }
  }

  if (lang !== 'tr') {
    window.alert = (a => m => a(T(String(m))))(window.alert.bind(window));
    window.confirm = (c => m => c(T(String(m))))(window.confirm.bind(window));
    document.title = T(document.title);
    new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'characterData') doNode(m.target);
        else if (m.type === 'attributes') doNode(m.target);
        else m.addedNodes.forEach(doNode);
      }
    }).observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
    document.addEventListener('DOMContentLoaded', () => doNode(document.body));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button');
    b.className = 'langsw';
    b.type = 'button';
    b.setAttribute('aria-label', 'Language');
    b.textContent = lang === 'en' ? 'TR' : 'EN';
    b.addEventListener('click', () => {
      const next = lang === 'en' ? 'tr' : 'en';
      try { localStorage.setItem('dolap.lang', next); } catch (e) {}
      const u = new URL(location.href);
      u.searchParams.set('lang', next);
      location.href = u.toString();
    });
    const host = document.querySelector('#nav') || document.querySelector('.top') || document.body;
    host.appendChild(b);
  });
})();
