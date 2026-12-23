const foods = [
{name:"Yeşil mercimek çorbası (1 kase - 250 ml, ev yapımı, tahmini)",kcal:180,protein:10,unit:"kase"},
{name:"Yeşil mercimek çorbası (1 kase - 250 ml, kemik iliği suyu ile, tahmini)",kcal:205,protein:11,unit:"kase"},

{name:"Garnitürlü sulu köfte (1 porsiyon - 9 küçük köfte, bezelye, havuç, patates; yaklaşık 250 g, tahmini)",kcal:363,protein:20,unit:"porsiyon"},


/* KAHVALTILIKLAR */
{name:"Adana şiş (1 adet - fotoğraftaki boyut, yağlı; yaklaşık 125 g çiğ)",kcal:325,protein:20,unit:"adet"},
{name:"Fırında tavuk şinitzel (1 adet - yaklaşık 150 g)",kcal:300,protein:27,unit:"adet"},
{name:"Fırında patates (100 g)",kcal:150,protein:2.5,unit:"100 g"},
{name:"Hamburger ekmeği (1 adet - yaklaşık 70 g)",kcal:190,protein:6,unit:"adet"},

/* WASA VE EV YAPIMI PİLAV */
{name:"Wasa gevrek ekmek (1 adet)",kcal:35,protein:1,unit:"adet"},
{name:"Zerdeçallı zeytinyağlı baldo pirinç pilavı (1 porsiyon - yarım su bardağı çiğ pirinç + 1 yemek kaşığı zeytinyağı)",kcal:430,protein:6.5,unit:"porsiyon"},


{name:"Yumurta",kcal:78,protein:6,unit:"adet"},
{name:"Dana kıyma (çiğ, 100 g)",kcal:215,protein:18,unit:"100 g"},
{name:"Yumurta beyazı",kcal:17,protein:4,unit:"adet"},
{name:"Süt (1 bardak - 200 ml)",kcal:122,protein:6,unit:"bardak"},
{name:"Yarım yağlı süt (1 bardak - 200 ml)",kcal:94,protein:7,unit:"bardak"},
{name:"Laktozsuz süt (1 bardak - 200 ml)",kcal:92,protein:6,unit:"bardak"},
  
{name:"Beyaz peynir (1 kibrit kutusu - 30 g)",kcal:80,protein:5,unit:"30 g"},
{name:"Muratbey Sürmeli beyaz peynir (1 kibrit kutusu - 30 g)",kcal:57,protein:2.9,unit:"30 g"},
{name:"Muratbey Sürmeli beyaz peynir (100 g)",kcal:191,protein:9.5,unit:"100 g"},
{name:"Üçgen peynir (1 adet - yaklaşık 17 g)",kcal:45,protein:2.2,unit:"adet"},
{name:"Kaşar peyniri (1 dilim - 20 g)",kcal:81,protein:5,unit:"dilim"},
{name:"Lor peyniri (1 yemek kaşığı - 30 g)",kcal:30,protein:5,unit:"kaşık"},
{name:"Labne (1 yemek kaşığı - 20 g)",kcal:58,protein:1,unit:"kaşık"},
{name:"Mozzarella (1 dilim - 30 g)",kcal:84,protein:7,unit:"dilim"},
{name:"Tulum peyniri (1 dilim - 30 g)",kcal:109,protein:7,unit:"dilim"},
{name:"Çeçil peyniri (1 porsiyon - 30 g)",kcal:87,protein:8,unit:"30 g"},

{name:"Yoğurt (1 kase - 200 g)",kcal:122,protein:8,unit:"kase"},
{name:"Süzme yoğurt (1 kase - 200 g)",kcal:194,protein:20,unit:"kase"},
{name:"Krem peynir (1 yemek kaşığı - 30 g)",kcal:100,protein:2,unit:"kaşık"},
{name:"Sek Quark (1 kutu - 140 g)",kcal:105,protein:18,unit:"kutu"},

{name:"Siyah zeytin",kcal:5,protein:0.1,unit:"adet"},
{name:"Yeşil zeytin",kcal:4,protein:0.1,unit:"adet"},

{name:"Karabuğday patlağı",kcal:19,protein:1,unit:"adet"},

{name:"Ekşi mayalı ekmek (1 dilim - 35 g)",kcal:85,protein:3,unit:"dilim"},
{name:"Tam buğday ekmeği (1 dilim - 30 g)",kcal:70,protein:3,unit:"dilim"},
{name:"Kepekli ekmek (1 dilim - 30 g)",kcal:65,protein:2.5,unit:"dilim"},
{name:"Kepekli ekmek (100 g)",kcal:250,protein:9,unit:"100 g"},

{name:"Menemen",kcal:160,protein:8,unit:"porsiyon"},
{name:"Omlet (2 yumurta)",kcal:180,protein:12,unit:"porsiyon"},
{name:"Tereyağı (1 çay kaşığı - 5 g)",kcal:36,protein:0,unit:"çay kaşığı"},
{name:"Zeytinyağı (1 yemek kaşığı - 10 ml)",kcal:80,protein:0,unit:"yemek kaşığı"},

{name:"Bal (1 yemek kaşığı - 21 g)",kcal:64,protein:0,unit:"kaşık"},
{name:"Reçel (1 yemek kaşığı - 20 g)",kcal:56,protein:0,unit:"kaşık"},
{name:"Tahin (1 yemek kaşığı - 15 g)",kcal:89,protein:3,unit:"kaşık"},
{name:"Pekmez (1 yemek kaşığı - 20 g)",kcal:58,protein:0,unit:"kaşık"},

{name:"Domates (1 orta boy - 120 g)",kcal:22,protein:1,unit:"adet"},
{name:"Salatalık (1 orta boy - 100 g)",kcal:15,protein:1,unit:"adet"},
{name:"Biber (1 adet - 100 g)",kcal:20,protein:1,unit:"adet"},
{name:"Közlenmiş biber (1 adet - 80 g)",kcal:25,protein:1,unit:"adet"},

{name:"Brokoli (1 porsiyon - 150 g)",kcal:53,protein:5,unit:"porsiyon"},
{name:"Ispanak (1 porsiyon - 180 g)",kcal:41,protein:5,unit:"porsiyon"},
{name:"Kabak (1 orta boy - 200 g)",kcal:34,protein:2,unit:"adet"},
{name:"Patlıcan (1 orta boy - 300 g)",kcal:75,protein:3,unit:"adet"},
{name:"Avokado (1/2 adet - 75 g)",kcal:120,protein:2,unit:"yarım adet"},
{name:"Fıstık ezmesi (1 yemek kaşığı - 16 g)",kcal:95,protein:4,unit:"kaşık"},

/* KÖFTECİ YUSUF */

{name:"Köfteci Yusuf Köfte Menü (200 g köfte + 200 g patates + salata)",kcal:920,protein:48,unit:"menü"},
{name:"Köfteci Yusuf Kasap Köfte (180 g)",kcal:450,protein:40,unit:"porsiyon"},
{name:"Köfteci Yusuf Dana Sucuk (150 g)",kcal:620,protein:32,unit:"porsiyon"},
{name:"Köfteci Yusuf Izgara Tavuk (200 g)",kcal:420,protein:62,unit:"porsiyon"},
{name:"Köfteci Yusuf Et Döner (200 g)",kcal:580,protein:46,unit:"porsiyon"},
{name:"Köfteci Yusuf Tavuk Şiş (220 g)",kcal:460,protein:65,unit:"porsiyon"},
{name:"Köfteci Yusuf Piyaz (200 g)",kcal:320,protein:14,unit:"porsiyon"},
{name:"Köfteci Yusuf Patates Kızartması (150 g)",kcal:470,protein:6,unit:"porsiyon"},
{name:"Köfteci Yusuf İçli Köfte (1 adet - yaklaşık 80 g)",kcal:190,protein:6,unit:"adet"},

/* HD İSKENDER */

{name:"HD İskender Klasik (120 g döner + tereyağlı pide + yoğurt + domates sosu)",kcal:980,protein:42,unit:"menü"},
{name:"HD İskender Duble (180 g döner + tereyağlı pide + yoğurt + domates sosu)",kcal:1280,protein:60,unit:"menü"},
{name:"HD Bursa Kebabı (150 g döner + pide + yoğurt)",kcal:1050,protein:48,unit:"menü"},
{name:"HD Et Döner Porsiyon (180 g)",kcal:620,protein:45,unit:"porsiyon"},
{name:"HD Pilav Üstü Döner (180 g döner + 200 g pilav)",kcal:890,protein:48,unit:"menü"},
{name:"HD Mercimek Çorbası (300 ml)",kcal:180,protein:8,unit:"kase"},
{name:"HD Sütlaç (150 g)",kcal:260,protein:7,unit:"porsiyon"},

/* ASPAVA MENÜLERİ */

{name:"Aspava Adana Menü (200 g Adana + 100 g bulgur pilavı + 100 g patates kızartması + lavaş + salata + ezme)",kcal:1250,protein:55,unit:"menü"},

{name:"Aspava Urfa Menü (200 g Urfa + 100 g bulgur pilavı + 100 g patates kızartması + lavaş + salata + ezme)",kcal:1180,protein:52,unit:"menü"},

{name:"Aspava Beyti Menü (250 g beyti + 100 g bulgur pilavı + 100 g patates kızartması + lavaş + salata + ezme)",kcal:1350,protein:58,unit:"menü"},

{name:"Aspava İskender Menü (200 g döner + tereyağlı pide + yoğurt + sos)",kcal:1150,protein:52,unit:"menü"},

{name:"Aspava Tavuk Şiş Menü (220 g tavuk şiş + 100 g bulgur pilavı + 100 g patates kızartması + lavaş + salata + ezme)",kcal:1050,protein:68,unit:"menü"},

/* IKEA MENÜLERİ */

{name:"IKEA İsveç Köfte Menü (8 köfte + 200 g patates püresi + 150 g patates kızartması)",kcal:980,protein:38,unit:"menü"},

{name:"IKEA İsveç Köfte Menü (12 köfte + 200 g patates püresi + 150 g patates kızartması)",kcal:1220,protein:52,unit:"menü"},

{name:"IKEA Tavuk Schnitzel Menü (200 g tavuk + 200 g pirinç pilavı + 150 g patates kızartması)",kcal:1080,protein:58,unit:"menü"},

{name:"IKEA Izgara Tavuk Menü (200 g tavuk + 200 g bulgur pilavı + 150 g patates kızartması)",kcal:930,protein:60,unit:"menü"},

{name:"IKEA Somon Menü (180 g somon + 200 g pirinç pilavı + 150 g patates kızartması)",kcal:1040,protein:47,unit:"menü"},

{name:"IKEA Dana Biftek Menü (200 g dana biftek + 200 g bulgur pilavı + 150 g patates kızartması)",kcal:1020,protein:60,unit:"menü"},

{name:"IKEA Sebze Köftesi Menü (180 g sebze köftesi + 200 g bulgur pilavı + 150 g patates kızartması)",kcal:790,protein:24,unit:"menü"},

{name:"IKEA Çocuk Köfte Menü (5 köfte + 125 g patates püresi + 100 g patates kızartması)",kcal:620,protein:22,unit:"menü"},

{name:"IKEA Pirinç Pilavı (200 g)",kcal:260,protein:5,unit:"porsiyon"},
{name:"IKEA Pirinç Pilavı (100 g)",kcal:130,protein:3,unit:"yarım porsiyon"},

{name:"IKEA Bulgur Pilavı (200 g)",kcal:240,protein:8,unit:"porsiyon"},
{name:"IKEA Bulgur Pilavı (100 g)",kcal:120,protein:4,unit:"yarım porsiyon"},

{name:"IKEA Patates Kızartması (150 g)",kcal:470,protein:6,unit:"porsiyon"},
{name:"IKEA Patates Kızartması (75 g)",kcal:235,protein:3,unit:"yarım porsiyon"},
/* KAHVALTI */

{name:"IKEA Kahvaltı Tabağı (peynir + zeytin + domates + salatalık + ekmek)",kcal:420,protein:18,unit:"menü"},

{name:"IKEA Büyük Kahvaltı Tabağı (peynir çeşitleri + yumurta + zeytin + domates + salatalık + ekmek)",kcal:680,protein:32,unit:"menü"},

{name:"IKEA Omlet (2 yumurta + garnitür)",kcal:220,protein:14,unit:"porsiyon"},

{name:"IKEA Güveçte Menemen (250 g)",kcal:240,protein:12,unit:"porsiyon"},

{name:"IKEA Dana Sucuk Patates (80 g sucuk + 200 g patates)",kcal:620,protein:22,unit:"porsiyon"},

/* SALATALAR */

{name:"IKEA Akdeniz Salatası (300 g)",kcal:280,protein:8,unit:"porsiyon"},

{name:"IKEA Izgara Tavuklu Salata (150 g tavuk + 200 g salata)",kcal:420,protein:38,unit:"porsiyon"},

{name:"IKEA Cevizli Narlı Roka Salatası (250 g)",kcal:360,protein:8,unit:"porsiyon"},

{name:"IKEA Karidesli Salata (300 g)",kcal:430,protein:30,unit:"porsiyon"},

/* TAMAMLAYICILAR */

{name:"IKEA Patates Püresi (200 g)",kcal:220,protein:5,unit:"porsiyon"},

{name:"IKEA Kızarmış Patates (150 g)",kcal:470,protein:6,unit:"porsiyon"},


{name:"IKEA Sarımsaklı Ekmek (100 g)",kcal:320,protein:8,unit:"porsiyon"},

{name:"IKEA Cacık (150 g)",kcal:90,protein:5,unit:"kase"},

{name:"IKEA Çorba (300 ml)",kcal:180,protein:8,unit:"kase"},

/* TATLILAR */
{name:"Muzlu çikolata soslu waffle (yaklaşık 10 cm parça)",kcal:300,protein:5,unit:"parça"},

{name:"Ferrero Rocher (1 adet - yaklaşık 12,5 g)",kcal:75,protein:1,unit:"adet"},

{name:"IKEA Cheesecake (120 g)",kcal:430,protein:7,unit:"porsiyon"},

{name:"IKEA Tiramisu (120 g)",kcal:450,protein:7,unit:"porsiyon"},

{name:"IKEA Elmalı Tart (120 g)",kcal:380,protein:5,unit:"porsiyon"},

{name:"IKEA Çikolatalı Almondy Kek (110 g)",kcal:470,protein:7,unit:"porsiyon"},

/* CHEF PİLAV (CEVİZLİDERE) */

{name:"Chef Pilav Tereyağlı Pirinç Pilavı (250 g)",kcal:390,protein:7,unit:"porsiyon"},
{name:"Chef Pilav Tereyağlı Pirinç Pilavı (125 g)",kcal:195,protein:4,unit:"yarım porsiyon"},

{name:"Chef Pilav Tereyağlı Nohutlu Pirinç Pilavı (250 g)",kcal:430,protein:10,unit:"porsiyon"},
{name:"Chef Pilav Tereyağlı Nohutlu Pirinç Pilavı (125 g)",kcal:215,protein:5,unit:"yarım porsiyon"},

{name:"Chef Pilav Pilav Üstü Tavuk Izgara (250 g pilav + 85 g çiğ tavuk + salata + turşu)",kcal:690,protein:34,unit:"menü"},
{name:"Chef Pilav Pilav Üstü Tavuk Izgara (125 g pilav + 85 g çiğ tavuk + salata + turşu)",kcal:495,protein:31,unit:"menü"},

{name:"Chef Pilav Pilav Üstü Köri Soslu Tavuk (250 g nohutlu pilav + 200 g tavuk + salata)",kcal:930,protein:58,unit:"menü"},
{name:"Chef Pilav Pilav Üstü Köri Soslu Tavuk (125 g nohutlu pilav + 200 g tavuk + salata)",kcal:715,protein:53,unit:"menü"},

{name:"Chef Pilav Pilav Üstü Double Tavuk Döner (250 g pilav + 130 g tavuk döner + salata + turşu)",kcal:860,protein:42,unit:"menü"},
{name:"Chef Pilav Pilav Üstü Double Tavuk Döner (125 g pilav + 130 g tavuk döner + salata + turşu)",kcal:665,protein:39,unit:"menü"},

{name:"Chef Pilav Cazip Sporcu Izgara (250 g pilav + 180 g çiğ bonfile tavuk + salata + turşu + kola)",kcal:980,protein:55,unit:"menü"},
{name:"Chef Pilav Cazip Sporcu Izgara (125 g pilav + 180 g çiğ bonfile tavuk + salata + turşu + kola)",kcal:785,protein:52,unit:"menü"},

{name:"Chef Pilav Double Izgara (250 g pilav + 270-300 g çiğ tavuk ızgara + salata + turşu)",kcal:1050,protein:82,unit:"menü"},
{name:"Chef Pilav Double Izgara (125 g pilav + 270-300 g çiğ tavuk ızgara + salata + turşu)",kcal:855,protein:79,unit:"menü"},

{name:"Chef Pilav Sporcu Izgara Pilavı (250 g pilav + 170-190 g çiğ tavuk ızgara + salata + turşu)",kcal:880,protein:55,unit:"menü"},
{name:"Chef Pilav Sporcu Izgara Pilavı (125 g pilav + 170-190 g çiğ tavuk ızgara + salata + turşu)",kcal:685,protein:52,unit:"menü"},

{name:"Chef Pilav Sporcu Pilavı (250 g nohutlu pilav + 150 g tavuk + salata + turşu)",kcal:820,protein:50,unit:"menü"},
{name:"Chef Pilav Sporcu Pilavı (125 g nohutlu pilav + 150 g tavuk + salata + turşu)",kcal:605,protein:45,unit:"menü"},

{name:"Chef Pilav Pilav Üstü Tavuk (250 g nohutlu pilav + 80 g tavuk + salata + turşu)",kcal:670,protein:31,unit:"menü"},
{name:"Chef Pilav Pilav Üstü Tavuk (125 g nohutlu pilav + 80 g tavuk + salata + turşu)",kcal:455,protein:26,unit:"menü"},

  
/* MAKARNALAR */

{name:"Makarna (180 g)",kcal:220,protein:8,unit:"porsiyon"},
{name:"Tam buğday makarna (180 g)",kcal:190,protein:8,unit:"porsiyon"},
{name:"Kaşarlı makarna (200 g)",kcal:340,protein:12,unit:"porsiyon"},


{name:"Et sote (250 g)",kcal:320,protein:30,unit:"porsiyon"},
{name:"Tas kebabı (250 g)",kcal:340,protein:28,unit:"porsiyon"},
{name:"Izgara köfte (250 g)",kcal:300,protein:26,unit:"porsiyon"},
{name:"Tavuk sote (250 g)",kcal:280,protein:32,unit:"porsiyon"},
{name:"Fırında tavuk (250 g)",kcal:260,protein:34,unit:"porsiyon"},
{name:"Tavuk kanat",kcal:320,protein:24,unit:"100 g"},
{name:"Patates salatası (250 g)",kcal:220,protein:5,unit:"porsiyon"},
{name:"Patates kroket",kcal:280,protein:6,unit:"100 g"},
{name:"Kaşarlı patates (250 g)",kcal:310,protein:8,unit:"porsiyon"},

  /* SÜTLÜCE KADAYIF MENÜSÜ — kalori/protein değerleri tahminidir; ürün gramajına göre değişebilir. */
/* Soğuk kadayıflar */
{name:"Sütlüce Fıstıklı Soğuk Kadayıf (1 dilim)",kcal:430,protein:7,unit:"dilim"},
{name:"Sütlüce Çikolatalı Soğuk Kadayıf (1 dilim)",kcal:450,protein:6,unit:"dilim"},
{name:"Sütlüce Fındıklı Soğuk Kadayıf (1 dilim)",kcal:430,protein:6,unit:"dilim"},
{name:"Sütlüce Cevizli Soğuk Kadayıf (1 dilim)",kcal:420,protein:6,unit:"dilim"},
{name:"Sütlüce Frambuazlı Soğuk Kadayıf (1 dilim)",kcal:440,protein:5,unit:"dilim"},
{name:"Sütlüce Yabanmersinli Soğuk Kadayıf (1 dilim)",kcal:440,protein:5,unit:"dilim"},
{name:"Sütlüce Portakallı Soğuk Kadayıf (1 dilim)",kcal:430,protein:5,unit:"dilim"},
/* Soğuk baklavalar: 1 adet; Sütlüce menüsündeki porsiyon 3 adet olarak listelenir */
{name:"Sütlüce Fıstıklı Soğuk Baklava (1 adet)",kcal:250,protein:4,unit:"adet"},
{name:"Sütlüce Fıstıklı Soğuk Baklava (3 adet porsiyon)",kcal:750,protein:12,unit:"porsiyon"},
{name:"Sütlüce Cevizli Soğuk Baklava (1 adet)",kcal:230,protein:3,unit:"adet"},
{name:"Sütlüce Fındıklı Soğuk Baklava (1 adet)",kcal:240,protein:3,unit:"adet"},
{name:"Sütlüce Çikolatalı Fıstıklı Soğuk Baklava (1 adet)",kcal:260,protein:4,unit:"adet"},
{name:"Sütlüce Bitter Çikolatalı Kahveli Soğuk Baklava (1 adet)",kcal:250,protein:3,unit:"adet"},
/* Şerbetli baklavalar */
{name:"Sütlüce Fıstık Sarma (1 adet)",kcal:180,protein:3,unit:"adet"},
{name:"Sütlüce Firuze (1 adet)",kcal:230,protein:4,unit:"adet"},
{name:"Sütlüce Cevizli Bülbül (1 adet)",kcal:170,protein:3,unit:"adet"},
{name:"Sütlüce Şöbiyet (1 adet)",kcal:220,protein:4,unit:"adet"},
{name:"Sütlüce Havuç Dilimi (1 dilim)",kcal:520,protein:8,unit:"dilim"},
{name:"Sütlüce Fıstıklı Dürüm (1 adet)",kcal:300,protein:6,unit:"adet"},
{name:"Sütlüce Midye Baklava (1 adet)",kcal:200,protein:4,unit:"adet"},
{name:"Sütlüce Kuru Baklava (1 adet)",kcal:190,protein:4,unit:"adet"},
{name:"Sütlüce Klasik Fıstıklı Baklava (1 adet)",kcal:180,protein:3,unit:"adet"},
{name:"Sütlüce Klasik Cevizli Baklava (1 adet)",kcal:170,protein:3,unit:"adet"},
{name:"Sütlüce Fıstıklı Özel Baklava (1 adet)",kcal:190,protein:4,unit:"adet"},
{name:"Sütlüce Cevizli Özel Baklava (1 adet)",kcal:170,protein:3,unit:"adet"},
{name:"Sütlüce Fıstıkzade Baklava (1 adet)",kcal:190,protein:4,unit:"adet"},
{name:"Sütlüce Ankara Baklava (1 adet)",kcal:180,protein:3,unit:"adet"},
{name:"Sütlüce Bıçak Sarma (1 adet)",kcal:210,protein:4,unit:"adet"},
/* Şerbetli kadayıflar */
{name:"Sütlüce Fıstıklı Basma Kadayıf (1 adet)",kcal:230,protein:4,unit:"adet"},
{name:"Sütlüce Cevizli Basma Kadayıf (1 adet)",kcal:210,protein:3,unit:"adet"},
{name:"Sütlüce Fıstıklı Burma Kadayıf (1 adet)",kcal:250,protein:4,unit:"adet"},
{name:"Sütlüce Cevizli Burma Kadayıf (1 adet)",kcal:210,protein:3,unit:"adet"},
{name:"Sütlüce Fıstıklı Sarma Kadayıf (1 adet)",kcal:240,protein:4,unit:"adet"},
{name:"Sütlüce Cevizli Sarma Kadayıf (1 adet)",kcal:210,protein:3,unit:"adet"},
/* Çikolata */
{name:"Sütlüce Dubai Çikolatası (1 adet)",kcal:600,protein:9,unit:"adet"},

/* İÇECEKLER */

{name:"Kola (330 ml)",kcal:139,protein:0,unit:"kutu"},
{name:"Zero kola (330 ml)",kcal:1,protein:0,unit:"kutu"},
{name:"Fanta (330 ml)",kcal:148,protein:0,unit:"kutu"},
{name:"Meyve suyu (200 ml)",kcal:90,protein:1,unit:"bardak"},
{name:"Şalgam (300 ml)",kcal:35,protein:1,unit:"şişe"},
{name:"Enerji içeceği (250 ml)",kcal:112,protein:0,unit:"kutu"},

/* SOSLAR */

{name:"Ketçap (1 yemek kaşığı)",kcal:20,protein:0,unit:"yemek kaşığı"},
{name:"Mayonez (1 yemek kaşığı)",kcal:94,protein:0,unit:"yemek kaşığı"},
{name:"Acı sos (1 yemek kaşığı)",kcal:10,protein:0,unit:"yemek kaşığı"},
{name:"Barbekü sos (1 yemek kaşığı)",kcal:35,protein:0,unit:"yemek kaşığı"},
{name:"Sarımsaklı mayonez (1 yemek kaşığı)",kcal:100,protein:0,unit:"yemek kaşığı"},
{name:"Hardal (1 yemek kaşığı)",kcal:15,protein:1,unit:"yemek kaşığı"},

/* ATIŞTIRMALIKLAR */

{name:"Patlamış mısır (100 g)",kcal:390,protein:12,unit:"100 g"},
{name:"Kraker (1 paket)",kcal:220,protein:4,unit:"adet"},
{name:"Cips (100 g)",kcal:540,protein:7,unit:"100 g"},
{name:"Çubuk kraker (100 g)",kcal:380,protein:10,unit:"100 g"},
{name:"Peynirli sandviç",kcal:340,protein:14,unit:"adet"},
{name:"Ton balıklı sandviç",kcal:420,protein:28,unit:"adet"},
{name:"Tavuklu sandviç",kcal:450,protein:32,unit:"adet"},

/* TATLILAR */

{name:"Baklava (1 dilim)",kcal:180,protein:3,unit:"dilim"},
{name:"Künefe (200 g)",kcal:520,protein:10,unit:"porsiyon"},
{name:"Sütlaç (200 g)",kcal:260,protein:8,unit:"kase"},
{name:"Kazandibi (200 g)",kcal:280,protein:7,unit:"kase"},
{name:"Profiterol (200 g)",kcal:450,protein:8,unit:"porsiyon"},
{name:"Cheesecake (1 dilim)",kcal:420,protein:8,unit:"dilim"},
{name:"Magnolia (250 g)",kcal:480,protein:7,unit:"porsiyon"},
{name:"Dondurma (100 g)",kcal:210,protein:4,unit:"100 g"},
{name:"Çikolata (100 g)",kcal:540,protein:7,unit:"100 g"},
{name:"Bisküvi (1 paket - 100 g)",kcal:450,protein:7,unit:"paket"},

/* KOMAGENE */

{name:"Komagene Çiğ Köfte (100 g)",kcal:180,protein:5,unit:"100 g"},
{name:"Komagene Çiğ Köfte (250 g)",kcal:450,protein:13,unit:"porsiyon"},

{name:"Komagene Dürüm (1 adet - 220 g)",kcal:420,protein:10,unit:"adet"},
{name:"Komagene Mega Dürüm (1 adet - 320 g)",kcal:620,protein:15,unit:"adet"},
{name:"Komagene Double Dürüm (1 adet - 420 g)",kcal:790,protein:20,unit:"adet"},

{name:"Komagene Etsiz Çiğ Köfte Menü (350 g)",kcal:650,protein:18,unit:"menü"},
{name:"Komagene Mega Menü (500 g)",kcal:900,protein:25,unit:"menü"},
{name:"Komagene Aile Boyu Menü (1000 g)",kcal:1800,protein:50,unit:"menü"},

{name:"Komagene Lavaş (1 adet - 60 g)",kcal:160,protein:5,unit:"adet"},
{name:"Komagene Mini Lavaş (1 adet - 30 g)",kcal:80,protein:2,unit:"adet"},

{name:"Komagene Nar Ekşisi (1 yemek kaşığı)",kcal:45,protein:0,unit:"yemek kaşığı"},
{name:"Komagene Acı Sos (1 yemek kaşığı)",kcal:10,protein:0,unit:"yemek kaşığı"},

{name:"Komagene Ayran (300 ml)",kcal:110,protein:6,unit:"şişe"},
{name:"Komagene Şalgam (300 ml)",kcal:35,protein:1,unit:"şişe"},

{name:"Komagene Marul (50 g)",kcal:8,protein:1,unit:"porsiyon"},
{name:"Komagene Turşu (50 g)",kcal:12,protein:0,unit:"porsiyon"},

/* ÇORBALAR */

{name:"Mercimek çorbası (250 ml)",kcal:150,protein:8,unit:"kase"},
{name:"Ezogelin çorbası (250 ml)",kcal:140,protein:6,unit:"kase"},
{name:"Yayla çorbası (250 ml)",kcal:120,protein:5,unit:"kase"},
{name:"Kıymalı börek (1 porsiyon - yaklaşık 150 g)",kcal:450,protein:16,unit:"porsiyon"},
{name:"Tarhana çorbası (250 ml)",kcal:130,protein:4,unit:"kase"},
{name:"Domates çorbası (250 ml)",kcal:110,protein:3,unit:"kase"},
{name:"Tavuk suyu çorba (250 ml)",kcal:100,protein:8,unit:"kase"},
{name:"İşkembe çorbası (250 ml)",kcal:180,protein:12,unit:"kase"},
{name:"Sebze çorbası (250 ml)",kcal:90,protein:3,unit:"kase"},

/* EV YEMEKLERİ */

{name:"Patates yemeği (250 g)",kcal:220,protein:5,unit:"porsiyon"},
{name:"Köfteli patates yemeği (300 g)",kcal:380,protein:22,unit:"porsiyon"},
{name:"Etli patates yemeği (300 g)",kcal:420,protein:28,unit:"porsiyon"},
{name:"Patates püresi (200 g)",kcal:180,protein:4,unit:"porsiyon"},
{name:"Kaşarlı patates püresi (200 g)",kcal:260,protein:8,unit:"porsiyon"},
{name:"Taze fasulye (250 g)",kcal:170,protein:5,unit:"porsiyon"},
{name:"Bezelye yemeği (250 g)",kcal:220,protein:8,unit:"porsiyon"},
{name:"Türlü (250 g)",kcal:180,protein:6,unit:"porsiyon"},
{name:"Bamya yemeği (250 g)",kcal:160,protein:5,unit:"porsiyon"},
{name:"Karnabahar (haşlanmış, 100 g)",kcal:23,protein:1.8,unit:"100 g"},
{name:"Karnabahar yemeği (250 g)",kcal:140,protein:6,unit:"porsiyon"},
{name:"Karnabahar kızartması (1 dilim, yaklaşık 5 cm)",kcal:70,protein:2.2,unit:"adet"},
{name:"Karnıyarık (1 adet)",kcal:300,protein:16,unit:"porsiyon"},
{name:"Musakka (250 g)",kcal:280,protein:18,unit:"porsiyon"},
{name:"Mantı (250 g)",kcal:350,protein:14,unit:"porsiyon"},
{name:"Kıymalı biber dolması - çok küçük (4–5 cm; 40–55 g)",kcal:75,protein:2.5,unit:"adet"},
{name:"Biber dolması - çok küçük, kıymasız (4–5 cm; 40–55 g)",kcal:70,protein:1.5,unit:"adet"},
{name:"Biber dolması - küçük, kıymasız (5–7 cm; 55–80 g)",kcal:100,protein:2,unit:"adet"},
{name:"Biber dolması - orta, kıymasız (7–9 cm; 80–120 g)",kcal:145,protein:3,unit:"adet"},
{name:"Biber dolması - büyük, kıymasız (9–12 cm; 120–170 g)",kcal:200,protein:4,unit:"adet"},
{name:"Pirinç ağırlıklı kıymalı mini dolma (3 × 4 cm; %90 pirinç, %10 kıyma)",kcal:50,protein:1.5,unit:"adet"},
{name:"Kıymalı biber dolması - küçük (5–7 cm; 55–80 g)",kcal:110,protein:3.5,unit:"adet"},
{name:"Kıymalı biber dolması - orta (7–9 cm; 80–120 g)",kcal:160,protein:5,unit:"adet"},
{name:"Kıymalı biber dolması - büyük (9–12 cm; 120–170 g)",kcal:220,protein:7,unit:"adet"},
{name:"Yaprak sarma (10 adet)",kcal:180,protein:6,unit:"10 adet"},

/* ŞARKÜTERİ */

{name:"Hindi füme (1 dilim - 10 g)",kcal:11,protein:2,unit:"dilim"},
{name:"Hindi füme (1 paket - 60 g)",kcal:66,protein:12,unit:"paket"},

{name:"Dana kaburga füme (1 dilim - 10 g)",kcal:18,protein:3,unit:"dilim"},
{name:"Dana kaburga füme (1 paket - 70 g)",kcal:123,protein:20,unit:"paket"},

{name:"Beyaz peynir (1 dilim - 30 g)",kcal:80,protein:5,unit:"dilim"},
{name:"Lor peyniri (1 porsiyon - 30 g)",kcal:30,protein:5,unit:"30 g"},

{name:"Sucuk (1 dilim - 5 g)",kcal:23,protein:1,unit:"dilim"},
{name:"Pastırma (1 dilim - 4 g)",kcal:10,protein:1.2,unit:"dilim"},
{name:"Salam (1 dilim)",kcal:14,protein:0.8,unit:"dilim"},
{name:"Hindi salam (1 dilim - 10 g)",kcal:12,protein:1,unit:"dilim"},
{name:"Dana jambon (1 dilim - 10 g)",kcal:15,protein:2,unit:"dilim"},

/* SEK QUARK */

{name:"Sek Quark çilekli (140 g)",kcal:135,protein:20,unit:"kutu"},
{name:"Sek Quark vanilyalı (140 g)",kcal:140,protein:20,unit:"kutu"},
{name:"Sek Quark limonlu cheesecake (140 g)",kcal:145,protein:20,unit:"kutu"},

/* TAVUK VE ET */

{name:"Izgara tavuk",kcal:165,protein:31,unit:"100 g"},
{name:"Tavuk göğsü",kcal:165,protein:31,unit:"100 g"},
{name:"Tavuk şiş",kcal:180,protein:30,unit:"100 g"},
{name:"Tavuk döner",kcal:215,protein:22,unit:"100 g"},
{name:"Biftek",kcal:220,protein:28,unit:"100 g"},
{name:"Köfte (1 adet - yaklaşık 4–4,5 cm çapında)",kcal:35,protein:3,unit:"adet"},
{name:"Et döner",kcal:290,protein:23,unit:"100 g"},
{name:"Kavurma",kcal:300,protein:24,unit:"100 g"},
{name:"Çıtır tavuk (100 g)",kcal:290,protein:20,unit:"100 g"},
{name:"Nugget (6 adet)",kcal:270,protein:14,unit:"porsiyon"},

/* BALIK */

{name:"Ton balığı",kcal:132,protein:28,unit:"100 g"},
{name:"Light ton balığı",kcal:110,protein:26,unit:"100 g"},
{name:"Somon",kcal:208,protein:20,unit:"100 g"},
{name:"Levrek",kcal:124,protein:24,unit:"100 g"},
{name:"Çipura",kcal:135,protein:20,unit:"100 g"},
{name:"Hamsi",kcal:131,protein:20,unit:"100 g"},

/* BAKLİYATLAR */

{name:"Kuru fasulye (250 g)",kcal:170,protein:10,unit:"porsiyon"},
{name:"Nohut yemeği (1 porsiyon - 250 g)",kcal:350,protein:16,unit:"porsiyon"},
{name:"Yeşil mercimek (250 g)",kcal:190,protein:13,unit:"porsiyon"},
{name:"Tavuklu pilav (300 g)",kcal:420,protein:28,unit:"porsiyon"},
{name:"Etli kuru fasulye (250 g)",kcal:280,protein:18,unit:"porsiyon"},
{name:"İmam bayıldı (250 g)",kcal:210,protein:4,unit:"porsiyon"},

/* KARBONHİDRATLAR */

{name:"Yulaf (1 tatlı kaşığı - 10 g)",kcal:39,protein:1.7,unit:"tatlı kaşığı"},
{name:"Pirinç pilavı (100 g)",kcal:130,protein:3,unit:"100 g"},
{name:"Bulgur pilavı (100 g)",kcal:120,protein:4,unit:"100 g"},
{name:"Patates",kcal:77,protein:2,unit:"100 g"},
{name:"Fırın patates",kcal:93,protein:2,unit:"100 g"},
{name:"Lahmacun",kcal:220,protein:11,unit:"adet"},
{name:"Pizza",kcal:285,protein:12,unit:"dilim"},
{name:"Hamburger",kcal:295,protein:17,unit:"adet"},
{name:"Tost",kcal:350,protein:16,unit:"adet"},
{name:"Simit",kcal:272,protein:9,unit:"adet"},
{name:"Tahıllı simit (çekirdekli)",kcal:310,protein:10,unit:"adet"},
{name:"Pide",kcal:450,protein:20,unit:"adet"},

/* DOMINO'S PİZZALARI */

{name:"Domino's Margarita (mozzarella + pizza sosu) - 1 dilim",kcal:210,protein:8,unit:"dilim"},

{name:"Domino's Süperos (jambon + sucuk + sosis + mozzarella + siyah zeytin + domates) - 1 dilim",kcal:235,protein:10,unit:"dilim"},

{name:"Domino's Bol Malzemos (jambon + pepperoni + sucuk + sosis + mısır + mantar + domates + mozzarella) - 1 dilim",kcal:245,protein:11,unit:"dilim"},

{name:"Domino's Karışık (sucuk + sosis + mısır + mantar + mozzarella) - 1 dilim",kcal:235,protein:10,unit:"dilim"},

{name:"Domino's Bol Etli (jambon + pepperoni + sucuk + sosis + küp sucuk + mantar + mozzarella) - 1 dilim",kcal:260,protein:13,unit:"dilim"},

{name:"Domino's Tavuklu (tavuk + mısır + köz biber + yeşil biber + mozzarella) - 1 dilim",kcal:230,protein:12,unit:"dilim"},

{name:"Domino's Extravaganzza (jambon + pepperoni + sosis + mısır + mantar + soğan + mozzarella) - 1 dilim",kcal:255,protein:12,unit:"dilim"},

{name:"Domino's Barbekü Soslu Tavuklu (tavuk + mısır + köz biber + barbekü sos) - 1 dilim",kcal:245,protein:12,unit:"dilim"},

{name:"Domino's Üç Peynirli (mozzarella + cheddar + olgunlaştırılmış peynir + sarımsak sos) - 1 dilim",kcal:250,protein:11,unit:"dilim"},

{name:"Domino's Konyalım (kavurma + soğan + köz biber + mozzarella) - 1 dilim",kcal:255,protein:13,unit:"dilim"},

{name:"Domino's Pastırma & Sucuk (pastırma + sucuk + mantar + domates + mozzarella) - 1 dilim",kcal:255,protein:13,unit:"dilim"},

/* PAN PİZZALAR */

{name:"Domino's Sucuk Pan Pizza (sucuk + mantar + mozzarella) - 1 dilim",kcal:270,protein:12,unit:"dilim"},

{name:"Domino's Bol Pan Pizza (sucuk + jambon + sosis + mantar + mısır + acı biber + mozzarella) - 1 dilim",kcal:285,protein:13,unit:"dilim"},

{name:"Domino's Süper Pan Pizza (pepperoni + jambon + zeytin + mısır + biber + mozzarella) - 1 dilim",kcal:280,protein:13,unit:"dilim"},

/* PIZZETTA */

{name:"Domino's Margarita Pizzetta (1 adet)",kcal:430,protein:16,unit:"adet"},

{name:"Domino's Sucuklu Pizzetta (1 adet)",kcal:500,protein:22,unit:"adet"},

{name:"Domino's Karışık Pizzetta (1 adet)",kcal:520,protein:24,unit:"adet"},

/* EKMEKLER */

{name:"Domino's Sarımsaklı Ekmek (6 dilim)",kcal:520,protein:12,unit:"6 dilim"},

{name:"Domino's Bol Peynirli Ekmek (6 dilim, cheddar + mozzarella + sarımsak sos)",kcal:920,protein:38,unit:"6 dilim"},

{name:"Domino's Sucuklu Bol Peynirli Ekmek (6 dilim, sucuk + cheddar + mozzarella + sarımsak sos)",kcal:1080,protein:48,unit:"6 dilim"},

/* DÜRÜMLER */

{name:"Domino's Tavuklu Dürümos (1 adet)",kcal:520,protein:28,unit:"adet"},

{name:"Domino's Bol Malzemeli Dürümos (1 adet)",kcal:580,protein:25,unit:"adet"},

/* KURUYEMİŞLER */

{name:"Badem",kcal:7,protein:0.3,unit:"adet"},
{name:"Fındık",kcal:9,protein:0.2,unit:"adet"},
{name:"Ceviz",kcal:26,protein:0.6,unit:"adet"},
{name:"Kaju",kcal:9,protein:0.3,unit:"adet"},
{name:"Antep fıstığı",kcal:4,protein:0.2,unit:"adet"},
{name:"Yer fıstığı",kcal:6,protein:0.3,unit:"adet"},
{name:"Ay çekirdeği",kcal:3,protein:0.1,unit:"adet"},
{name:"Kabak çekirdeği",kcal:5,protein:0.3,unit:"adet"},
{name:"Leblebi",kcal:4,protein:0.2,unit:"adet"},
{name:"Kuru üzüm",kcal:3,protein:0.03,unit:"adet"},
{name:"Kuru kayısı",kcal:17,protein:0.5,unit:"adet"},
{name:"Hurma",kcal:23,protein:0.2,unit:"adet"},

/* MEYVELER */

{name:"Elma",kcal:95,protein:0,unit:"adet"},
{name:"Muz",kcal:105,protein:1,unit:"adet"},
{name:"Portakal",kcal:62,protein:1,unit:"adet"},
{name:"Mandalina",kcal:47,protein:1,unit:"adet"},
{name:"Çilek",kcal:32,protein:1,unit:"100 g"},
{name:"Karpuz",kcal:30,protein:1,unit:"100 g"},
{name:"Kayısı (1 adet)",kcal:17,protein:0.5,unit:"adet"},
{name:"Erik (1 adet)",kcal:30,protein:0.5,unit:"adet"},
{name:"Yaban mersini (100 g)",kcal:57,protein:0.7,unit:"100 g"},
{name:"Nar (100 g tane)",kcal:83,protein:1.7,unit:"100 g"},
{name:"Mango (100 g)",kcal:60,protein:0.8,unit:"100 g"},
{name:"Ananas (100 g)",kcal:50,protein:0.5,unit:"100 g"},
{name:"Kiraz (100 g)",kcal:63,protein:1.1,unit:"100 g"},
{name:"Şeftali (1 orta boy)",kcal:60,protein:1.4,unit:"adet"},
{name:"Kivi (1 adet)",kcal:45,protein:0.8,unit:"adet"},
{name:"Armut (1 orta boy)",kcal:100,protein:0.6,unit:"adet"},
{name:"Üzüm (100 g)",kcal:69,protein:0.7,unit:"100 g"},

/* PROTEİN ÜRÜNLERİ */

{name:"Protein tozu",kcal:100,protein:20,unit:"25 g"},
{name:"Proteinli puding (1 kutu)",kcal:150,protein:20,unit:"kutu"},
{name:"Kreatin",kcal:0,protein:0,unit:"5 g"},

/* FELLAS PROTEIN BAR */

{name:"Fellas Protein Bar Kakao (50 g)",kcal:195,protein:15,unit:"adet"},

{name:"Fellas Protein Bar Fıstık Ezmesi (50 g)",kcal:205,protein:15,unit:"adet"},

{name:"Fellas Protein Bar Brownie (50 g)",kcal:200,protein:15,unit:"adet"},

{name:"Fellas Protein Bar Hindistan Cevizi (50 g)",kcal:190,protein:15,unit:"adet"},

{name:"Fellas Protein Bar Tuzlu Karamel (50 g)",kcal:200,protein:15,unit:"adet"},
  
/* PROTEİNLİ SÜTLER */

{name:"İçim Fit Protein Kakaolu Süt (1 şişe - 400 ml)",kcal:188,protein:26,unit:"şişe"},

{name:"Pınar Proteinli Süt (500 ml)",kcal:220,protein:30,unit:"şişe"},

{name:"Proteinli Süt (56 g protein - 500 ml)",kcal:360,protein:56,unit:"şişe"},
  

/* PROTEIN OCEAN */

{name:"Protein Ocean Protein Bar (50 g)",kcal:200,protein:20,unit:"adet"},
{name:"Protein Ocean Big Boy Protein Bar (50 g)",kcal:210,protein:20,unit:"adet"},
{name:"Protein Ocean Fıstıklı Protein Bar (50 g)",kcal:220,protein:20,unit:"adet"},
{name:"Protein Ocean Kakaolu Protein Bar (50 g)",kcal:200,protein:20,unit:"adet"},
{name:"Protein Ocean Hindistan Cevizli Protein Bar (50 g)",kcal:205,protein:20,unit:"adet"},

/* PROTEINOCEAN TAKVİYELERİ */

{name:"Protein Ocean Kreatin (5 g)",kcal:0,protein:0,unit:"ölçek"},
{name:"Protein Ocean Elektrolit (2 g)",kcal:0,protein:0,unit:"ölçek"},
{name:"Protein Ocean Energy Gel (60 ml)",kcal:121,protein:0,unit:"adet"},
{name:"Magnimore Plus",kcal:0,protein:0,unit:"tablet"},
{name:"D3 + K2",kcal:0,protein:0,unit:"damla"},
{name:"B12",kcal:0,protein:0,unit:"tablet"},

/* İÇECEKLER */

{name:"Çay",kcal:0,protein:0,unit:"bardak"},
{name:"Ayran",kcal:37,protein:2,unit:"100 ml"},
{name:"Kefir",kcal:60,protein:3.5,unit:"100 ml"},
{name:"Maden suyu",kcal:0,protein:0,unit:"şişe"},
{name:"Şekersiz soda",kcal:0,protein:0,unit:"şişe"},
{name:"Limonata (250 ml)",kcal:110,protein:0,unit:"bardak"},
  
/* KAHVELER */

{name:"Türk kahvesi",kcal:7,protein:0,unit:"fincan"},
{name:"Espresso",kcal:3,protein:0,unit:"fincan"},
{name:"Buzlu espresso",kcal:3,protein:0,unit:"fincan"},
{name:"Americano",kcal:5,protein:0,unit:"fincan"},
{name:"Buzlu americano",kcal:5,protein:0,unit:"fincan"},
{name:"Filtre kahve",kcal:5,protein:0,unit:"fincan"},
{name:"Latte",kcal:120,protein:6,unit:"fincan"},
{name:"Buzlu latte",kcal:120,protein:6,unit:"fincan"},


/* DÜRÜMLER */

{name:"Hatay dürüm",kcal:780,protein:38,unit:"adet"},
{name:"Tavuk dürüm",kcal:540,protein:35,unit:"adet"},
{name:"Et dürüm",kcal:690,protein:38,unit:"adet"},
{name:"Adana dürüm",kcal:720,protein:36,unit:"adet"},
{name:"Urfa dürüm",kcal:680,protein:34,unit:"adet"},
{name:"Tantuni",kcal:620,protein:32,unit:"adet"},
{name:"Tavuk tantuni",kcal:520,protein:34,unit:"adet"},

/* HAMBURGERLER */

{name:"Big Mac Menü",kcal:1080,protein:32,unit:"menü"},
{name:"Cheeseburger Menü",kcal:920,protein:28,unit:"menü"},
{name:"Cheeseburger",kcal:320,protein:18,unit:"adet"},
{name:"Texas Burger",kcal:980,protein:48,unit:"porsiyon"},
{name:"Smoke Burger",kcal:1050,protein:52,unit:"porsiyon"},
{name:"Cheddar Burger",kcal:1100,protein:50,unit:"porsiyon"},
{name:"BBQ Burger",kcal:1020,protein:49,unit:"porsiyon"},
{name:"Texas Steak",kcal:780,protein:60,unit:"porsiyon"},
{name:"Dana Kaburga",kcal:850,protein:55,unit:"porsiyon"},
{name:"BBQ Tavuk",kcal:690,protein:52,unit:"porsiyon"},
{name:"Çıtır Tavuk Burger",kcal:920,protein:40,unit:"porsiyon"},
{name:"King Chicken",kcal:620,protein:28,unit:"adet"},
{name:"King Chicken Menü",kcal:1120,protein:36,unit:"menü"},
{name:"Whopper",kcal:690,protein:31,unit:"adet"},
{name:"Whopper Menü",kcal:1170,protein:38,unit:"menü"},
{name:"Double Whopper",kcal:930,protein:48,unit:"adet"},
{name:"Double Whopper Menü",kcal:1410,protein:55,unit:"menü"},
{name:"Chicken Royale",kcal:660,protein:30,unit:"adet"},
{name:"Chicken Royale Menü",kcal:1140,protein:37,unit:"menü"},
{name:"Big King",kcal:540,protein:27,unit:"adet"},
{name:"Big King Menü",kcal:1020,protein:34,unit:"menü"},
{name:"Patates kızartması (orta)",kcal:340,protein:4,unit:"porsiyon"},
{name:"Karışık sebze kızartması (100 g)",kcal:180,protein:2.5,unit:"100 g"},
{name:"Soğan halkası (8 adet)",kcal:280,protein:5,unit:"porsiyon"},
  
  /* TEXAS SMOKE HOUSE */

{name:"Texas Burger Menü",kcal:1350,protein:58,unit:"menü"},
{name:"Smoke Burger Menü",kcal:1420,protein:60,unit:"menü"},
{name:"Cheddar Burger Menü",kcal:1450,protein:62,unit:"menü"},
{name:"BBQ Burger Menü",kcal:1380,protein:59,unit:"menü"},
{name:"Patates sepeti (170 g)",kcal:420,protein:6,unit:"porsiyon"},

/* PİZZALAR */

{name:"Margherita Pizza",kcal:285,protein:12,unit:"dilim"},
{name:"Karışık Pizza",kcal:320,protein:14,unit:"dilim"},
{name:"Sucuklu Pizza",kcal:340,protein:15,unit:"dilim"},
{name:"Bol Malzemeli Pizza",kcal:360,protein:17,unit:"dilim"},

/* SAYREM MENÜLERİ — kalori/protein değerleri porsiyon ve sos miktarına göre tahminidir; ana tabak yanında makarna/pilav, salata ve roll ekmek dahildir. */
{name:"Sayrem Dağ Kekikli Tavuk Menü",kcal:900,protein:52,unit:"menü"},
{name:"Sayrem Café de Paris Soslu Tavuk Menü",kcal:1050,protein:48,unit:"menü"},
{name:"Sayrem Körili Tavuk Menü",kcal:950,protein:48,unit:"menü"},
{name:"Sayrem Barbekü Soslu Tavuk Menü",kcal:980,protein:50,unit:"menü"},
{name:"Sayrem Cheddarlı Tavuk Menü",kcal:1050,protein:50,unit:"menü"},
{name:"Sayrem Hellim Soslu Tavuk Menü",kcal:1050,protein:50,unit:"menü"},
{name:"Sayrem Izgara Tavuk Bonfile Menü",kcal:750,protein:58,unit:"menü"},
{name:"Sayrem Sayrem Ateşi Menü",kcal:1050,protein:55,unit:"menü"},
{name:"Sayrem Mantar Soslu Tavuk Menü",kcal:950,protein:48,unit:"menü"},
{name:"Sayrem Tikka Masala Soslu Tavuk Menü",kcal:950,protein:48,unit:"menü"},
{name:"Sayrem Tavuk Hünkarbeğendi Menü",kcal:1000,protein:48,unit:"menü"},
{name:"Sayrem Kemiksiz Izgara Tavuk Pirzola Menü",kcal:850,protein:55,unit:"menü"},
{name:"Sayrem Meksika Soslu Tavuk Menü",kcal:950,protein:48,unit:"menü"},
{name:"Sayrem Tavuk Pirzola Kavurma Menü",kcal:1050,protein:48,unit:"menü"},
{name:"Sayrem Tatlı Ekşi Soslu Tavuk Menü",kcal:950,protein:48,unit:"menü"},
{name:"Sayrem Tavuk Çökertme Menü",kcal:1100,protein:48,unit:"menü"},
{name:"Sayrem Soya Soslu Tavuk Menü",kcal:950,protein:48,unit:"menü"},
{name:"Sayrem Tavuk Schnitzel Menü",kcal:1100,protein:42,unit:"menü"},
{name:"Sayrem Susamlı Tavuk Menü",kcal:1100,protein:48,unit:"menü"},
{name:"Sayrem Supram Soslu Tavuk Menü",kcal:1050,protein:48,unit:"menü"},
{name:"Sayrem Special Tavuk Menü",kcal:900,protein:48,unit:"menü"},
{name:"Sayrem Chili Soslu Tavuk Menü",kcal:950,protein:48,unit:"menü"},
{name:"Sayrem Dana Külbastı Menü",kcal:1050,protein:55,unit:"menü"},
{name:"Sayrem Dana Kavurma Menü",kcal:1100,protein:50,unit:"menü"},
{name:"Sayrem Tereyağlı Ciğer Kavurma Menü",kcal:1000,protein:38,unit:"menü"},
{name:"Sayrem Tereyağlı Yaprak Ciğer Menü",kcal:950,protein:38,unit:"menü"},
{name:"Sayrem Arpacık Dana Kavurma Menü",kcal:1100,protein:50,unit:"menü"},
{name:"Sayrem Izgara Köfte Menü (6 adet)",kcal:1000,protein:42,unit:"menü"},
{name:"Sayrem Mercimek Çorbası (ekmekli)",kcal:220,protein:8,unit:"kase"},
{name:"Sayrem Tavuk Suyu Çorbası (ekmekli)",kcal:250,protein:12,unit:"kase"},
{name:"Sayrem Fettuccine Alfredo",kcal:750,protein:20,unit:"porsiyon"},
{name:"Sayrem Pesto Soslu Penne",kcal:650,protein:20,unit:"porsiyon"},
{name:"Sayrem Makarna (sade, pişmiş 250 g)",kcal:390,protein:13,unit:"porsiyon"},
{name:"Sayrem Pirinç Pilavı (200 g)",kcal:300,protein:5,unit:"porsiyon"},
{name:"Sayrem Roll Ekmek (1 adet)",kcal:150,protein:5,unit:"adet"},

/* TAVUK DÜNYASI - RESMİ BESİN DEĞERLERİ (Kasım 2026) */
/* Standart tabak: ana ürün + pesto soslu makarna + Akdeniz salata. */
{name:"Tavuk Dünyası Alinazik Tavuk (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:795.7,protein:48.3,unit:"tabak"},
{name:"Tavuk Dünyası Bademli Çıtır Schnitzel (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:1053.9,protein:60.5,unit:"tabak"},
{name:"Tavuk Dünyası Baharatlım (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:770.8,protein:53.2,unit:"tabak"},
{name:"Tavuk Dünyası Barbeküs (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:802.3,protein:52,unit:"tabak"},
{name:"Tavuk Dünyası Bi' Köri (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:786.8,protein:51,unit:"tabak"},
{name:"Tavuk Dünyası Bi' Margarita (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:779.3,protein:57.6,unit:"tabak"},
{name:"Tavuk Dünyası Cafe De Paris (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:845.2,protein:57.5,unit:"tabak"},
{name:"Tavuk Dünyası Chili Lokumu (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:811.5,protein:59.5,unit:"tabak"},
{name:"Tavuk Dünyası Efsane Buffalo (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:800,protein:53.9,unit:"tabak"},
{name:"Tavuk Dünyası Fül Fül (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:838,protein:63.1,unit:"tabak"},
{name:"Tavuk Dünyası Kekiklim (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:890.7,protein:61.2,unit:"tabak"},
{name:"Tavuk Dünyası Kendini Beğenmiş Tavuk (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:993.7,protein:53,unit:"tabak"},
{name:"Tavuk Dünyası Közlüce (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:781.4,protein:58,unit:"tabak"},
{name:"Tavuk Dünyası Kremantar (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:822,protein:58.6,unit:"tabak"},
{name:"Tavuk Dünyası Labiate (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:874.9,protein:59.6,unit:"tabak"},
{name:"Tavuk Dünyası Mucidinden Soslu Tavuk (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:880.6,protein:65.9,unit:"tabak"},
{name:"Tavuk Dünyası Sriracha Soslu Tavuk (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:934.6,protein:53.1,unit:"tabak"},
{name:"Tavuk Dünyası Şefin Tavası (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:772.3,protein:50.5,unit:"tabak"},
{name:"Tavuk Dünyası Tavuk Teriyaki (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:842.5,protein:62.1,unit:"tabak"},
{name:"Tavuk Dünyası Trüflü Tavuk (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:872.6,protein:60.8,unit:"tabak"},
{name:"Tavuk Dünyası Peynirlim (standart tabak: tavuk + pesto makarna + Akdeniz salata)",kcal:790.9,protein:61.7,unit:"tabak"},
{name:"Tavuk Dünyası Alinazik Tavuk (sadece tavuk, 1 porsiyon)",kcal:376.8,protein:36.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Alinazik Tavuk (sadece tavuk, 100 g)",kcal:125.6,protein:12.2,unit:"100 g"},
{name:"Tavuk Dünyası Bademli Çıtır Schnitzel (sadece tavuk, 1 porsiyon)",kcal:635,protein:48.8,unit:"porsiyon"},
{name:"Tavuk Dünyası Bademli Çıtır Schnitzel (sadece tavuk, 100 g)",kcal:254,protein:19.5,unit:"100 g"},
{name:"Tavuk Dünyası Baharatlım (sadece tavuk, 1 porsiyon)",kcal:351.9,protein:41.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Baharatlım (sadece tavuk, 100 g)",kcal:163.7,protein:19.3,unit:"100 g"},
{name:"Tavuk Dünyası Barbeküs (sadece tavuk, 1 porsiyon)",kcal:383.4,protein:40.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Barbeküs (sadece tavuk, 100 g)",kcal:178.3,protein:18.7,unit:"100 g"},
{name:"Tavuk Dünyası Bi' Köri (sadece tavuk, 1 porsiyon)",kcal:367.9,protein:39.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Bi' Köri (sadece tavuk, 100 g)",kcal:171.1,protein:18.3,unit:"100 g"},
{name:"Tavuk Dünyası Bi' Margarita (sadece tavuk, 1 porsiyon)",kcal:360.4,protein:45.9,unit:"porsiyon"},
{name:"Tavuk Dünyası Bi' Margarita (sadece tavuk, 100 g)",kcal:167.6,protein:21.3,unit:"100 g"},
{name:"Tavuk Dünyası Cafe De Paris (sadece tavuk, 1 porsiyon)",kcal:426.3,protein:45.8,unit:"porsiyon"},
{name:"Tavuk Dünyası Cafe De Paris (sadece tavuk, 100 g)",kcal:198.3,protein:21.3,unit:"100 g"},
{name:"Tavuk Dünyası Chili Lokumu (sadece tavuk, 1 porsiyon)",kcal:392.6,protein:47.8,unit:"porsiyon"},
{name:"Tavuk Dünyası Chili Lokumu (sadece tavuk, 100 g)",kcal:182.6,protein:22.3,unit:"100 g"},
{name:"Tavuk Dünyası Efsane Buffalo (sadece tavuk, 1 porsiyon)",kcal:381,protein:42.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Efsane Buffalo (sadece tavuk, 100 g)",kcal:177.2,protein:19.6,unit:"100 g"},
{name:"Tavuk Dünyası Fül Fül (sadece tavuk, 1 porsiyon)",kcal:419.1,protein:51.4,unit:"porsiyon"},
{name:"Tavuk Dünyası Fül Fül (sadece tavuk, 100 g)",kcal:194.9,protein:23.9,unit:"100 g"},
{name:"Tavuk Dünyası Kekiklim (sadece tavuk, 1 porsiyon)",kcal:471.8,protein:49.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Kekiklim (sadece tavuk, 100 g)",kcal:219.4,protein:23,unit:"100 g"},
{name:"Tavuk Dünyası Kendini Beğenmiş Tavuk (sadece tavuk, 1 porsiyon)",kcal:574.7,protein:41.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Kendini Beğenmiş Tavuk (sadece tavuk, 100 g)",kcal:191.6,protein:13.8,unit:"100 g"},
{name:"Tavuk Dünyası Közlüce (sadece tavuk, 1 porsiyon)",kcal:362.5,protein:46.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Közlüce (sadece tavuk, 100 g)",kcal:168.6,protein:21.6,unit:"100 g"},
{name:"Tavuk Dünyası Kremantar (sadece tavuk, 1 porsiyon)",kcal:403.1,protein:46.9,unit:"porsiyon"},
{name:"Tavuk Dünyası Kremantar (sadece tavuk, 100 g)",kcal:187.5,protein:21.8,unit:"100 g"},
{name:"Tavuk Dünyası Labiate (sadece tavuk, 1 porsiyon)",kcal:456,protein:47.9,unit:"porsiyon"},
{name:"Tavuk Dünyası Labiate (sadece tavuk, 100 g)",kcal:212.1,protein:22.3,unit:"100 g"},
{name:"Tavuk Dünyası Mucidinden Soslu Tavuk (sadece tavuk, 1 porsiyon)",kcal:461.7,protein:54.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Mucidinden Soslu Tavuk (sadece tavuk, 100 g)",kcal:214.8,protein:25.2,unit:"100 g"},
{name:"Tavuk Dünyası Sriracha Soslu Tavuk (sadece tavuk, 1 porsiyon)",kcal:515.7,protein:41.4,unit:"porsiyon"},
{name:"Tavuk Dünyası Sriracha Soslu Tavuk (sadece tavuk, 100 g)",kcal:239.9,protein:19.3,unit:"100 g"},
{name:"Tavuk Dünyası Şefin Tavası (sadece tavuk, 1 porsiyon)",kcal:353.4,protein:38.8,unit:"porsiyon"},
{name:"Tavuk Dünyası Şefin Tavası (sadece tavuk, 100 g)",kcal:164.4,protein:18,unit:"100 g"},
{name:"Tavuk Dünyası Tavuk Teriyaki (sadece tavuk, 1 porsiyon)",kcal:423.6,protein:50.4,unit:"porsiyon"},
{name:"Tavuk Dünyası Tavuk Teriyaki (sadece tavuk, 100 g)",kcal:197,protein:23.4,unit:"100 g"},
{name:"Tavuk Dünyası Trüflü Tavuk (sadece tavuk, 1 porsiyon)",kcal:453.7,protein:49.1,unit:"porsiyon"},
{name:"Tavuk Dünyası Trüflü Tavuk (sadece tavuk, 100 g)",kcal:211,protein:22.8,unit:"100 g"},
{name:"Tavuk Dünyası Peynirlim (sadece tavuk, 1 porsiyon)",kcal:372,protein:50,unit:"porsiyon"},
{name:"Tavuk Dünyası Peynirlim (sadece tavuk, 100 g)",kcal:173,protein:23.3,unit:"100 g"},
{name:"Çocuk Dünyası Çıtır Çıtır Tavuklum (standart tabak)",kcal:815.3,protein:40.8,unit:"tabak"},
{name:"Çocuk Dünyası Neşeli Tavuklum (standart tabak)",kcal:541,protein:39.8,unit:"tabak"},
{name:"Çocuk Dünyası Sevimli Köftem (standart tabak)",kcal:682.3,protein:22.7,unit:"tabak"},
{name:"Tavuk Dünyası Çıtır Çıtır Tavuklum (sadece tavuk, 1 porsiyon)",kcal:522.3,protein:32.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Çıtır Çıtır Tavuklum (sadece tavuk, 100 g)",kcal:326.5,protein:20.4,unit:"100 g"},
{name:"Tavuk Dünyası Neşeli Tavuklum (sadece tavuk, 1 porsiyon)",kcal:248.1,protein:31.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Neşeli Tavuklum (sadece tavuk, 100 g)",kcal:167.6,protein:21.3,unit:"100 g"},
{name:"Tavuk Dünyası Sevimli Köftem (sadece köfte, 1 porsiyon)",kcal:389.3,protein:14.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Sevimli Köftem (sadece köfte, 100 g)",kcal:324.4,protein:12.1,unit:"100 g"},
{name:"Tavuk Dünyası Mangal Köfte (standart tabak)",kcal:808.2,protein:26.2,unit:"tabak"},
{name:"Tavuk Dünyası Kendini Beğenmiş Köfte (standart tabak)",kcal:1041.8,protein:28.6,unit:"tabak"},
{name:"Tavuk Dünyası Mangal Köfte (sadece köfte, 1 porsiyon)",kcal:389.3,protein:14.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Mangal Köfte (sadece köfte, 100 g)",kcal:324.4,protein:12.1,unit:"100 g"},
{name:"Tavuk Dünyası Kendini Beğenmiş Köfte (sadece köfte, 1 porsiyon)",kcal:622.8,protein:16.9,unit:"porsiyon"},
{name:"Tavuk Dünyası Kendini Beğenmiş Köfte (sadece köfte, 100 g)",kcal:222.4,protein:7,unit:"100 g"},
{name:"Tavuk Dünyası Pesto Soslu Makarna (1 porsiyon)",kcal:362.8,protein:10.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Pesto Soslu Makarna (100 g)",kcal:164.9,protein:4.6,unit:"100 g"},
{name:"Tavuk Dünyası Domates Soslu Makarna (1 porsiyon)",kcal:294.6,protein:9.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Domates Soslu Makarna (100 g)",kcal:133.9,protein:4.3,unit:"100 g"},
{name:"Tavuk Dünyası Klasik Patates (1 porsiyon)",kcal:568.1,protein:6.1,unit:"porsiyon"},
{name:"Tavuk Dünyası Klasik Patates (100 g)",kcal:378.7,protein:4.1,unit:"100 g"},
{name:"Tavuk Dünyası Akdeniz Salata (1 porsiyon)",kcal:56.1,protein:1.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Akdeniz Salata (100 g)",kcal:70.1,protein:1.9,unit:"100 g"},
{name:"Tavuk Dünyası Sebze (1 porsiyon)",kcal:232.5,protein:2.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Sebze (100 g)",kcal:155,protein:1.7,unit:"100 g"},
{name:"Tavuk Dünyası Penne Napoliten",kcal:813.3,protein:47.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Penne Alfredo",kcal:983.4,protein:49.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Penne Schnitzel",kcal:1027,protein:50.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Çıtır Tavuklum Salata",kcal:485.7,protein:37.7,unit:"porsiyon"},
{name:"Tavuk Dünyası Humuslu Falafel Salata",kcal:804.1,protein:24.4,unit:"porsiyon"},
{name:"Tavuk Dünyası Izgara Hellimli Salata",kcal:304.6,protein:2.7,unit:"porsiyon"},
{name:"Tavuk Dünyası Sezarım Tavuklu Salata",kcal:427.3,protein:40.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Şefin Salatası",kcal:423.9,protein:33.4,unit:"porsiyon"},
{name:"Tavuk Dünyası Schnitzel Salata",kcal:420.1,protein:26.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Orta Klasik Patates",kcal:757.5,protein:9.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Büyük Klasik Patates",kcal:1136.2,protein:14.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Orta Beş Baharatlı Patates",kcal:565.6,protein:6.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Büyük Beş Baharatlı Patates",kcal:848.5,protein:9.7,unit:"porsiyon"},
{name:"Tavuk Dünyası Humus",kcal:214.2,protein:14.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Falafel",kcal:314.4,protein:9.9,unit:"porsiyon"},
{name:"Tavuk Dünyası Beğendi",kcal:186.2,protein:3.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Alinazik (başlangıç)",kcal:98,protein:4.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Çıtır Tavuk Küpleri",kcal:522.3,protein:32.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Peynir Çubukları",kcal:539.1,protein:16.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Churros Patates",kcal:663,protein:4.6,unit:"porsiyon"},
{name:"Tavuk Dünyası Karışık Başlangıç Tabağı",kcal:1219.8,protein:25.9,unit:"porsiyon"},
{name:"Tavuk Dünyası Peynirli Patates Topları",kcal:430.8,protein:5.3,unit:"porsiyon"},
{name:"Tavuk Dünyası Fül Fül Pirzola (standart tabak: pirzola + pesto makarna + patates + Akdeniz salata)",kcal:1452.1,protein:68.9,unit:"tabak"},
{name:"Tavuk Dünyası Izgara Pirzola (standart tabak: pirzola + pesto makarna + patates + Akdeniz salata)",kcal:1332.3,protein:72.7,unit:"tabak"},
{name:"Tavuk Dünyası Kekiklim Pirzola (standart tabak: pirzola + pesto makarna + patates + Akdeniz salata)",kcal:1518.2,protein:70.7,unit:"tabak"},
{name:"Tavuk Dünyası Fül Fül Pirzola (sadece pirzola, 1 porsiyon)",kcal:580.6,protein:54.4,unit:"porsiyon"},
{name:"Tavuk Dünyası Fül Fül Pirzola (sadece pirzola, 100 g)",kcal:215,protein:20.2,unit:"100 g"},
{name:"Tavuk Dünyası Izgara Pirzola (sadece pirzola, 1 porsiyon)",kcal:460.7,protein:58.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Izgara Pirzola (sadece pirzola, 100 g)",kcal:192,protein:24.2,unit:"100 g"},
{name:"Tavuk Dünyası Kekiklim Pirzola (sadece pirzola, 1 porsiyon)",kcal:646.7,protein:56.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Kekiklim Pirzola (sadece pirzola, 100 g)",kcal:239.5,protein:20.8,unit:"100 g"},
{name:"Tavuk Dünyası Domates Çorbası (1 porsiyon)",kcal:104.4,protein:2.5,unit:"porsiyon"},
{name:"Tavuk Dünyası Mercimek Çorbası (1 porsiyon)",kcal:197.8,protein:14.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Tavuk Suyu Çorbası (1 porsiyon)",kcal:128.5,protein:22.1,unit:"porsiyon"},
{name:"Tavuk Dünyası Fındıklı Fırın Sütlaç (1 porsiyon)",kcal:435,protein:7.9,unit:"porsiyon"},
{name:"Tavuk Dünyası Fındıklı Fırın Sütlaç (100 g)",kcal:174,protein:3.2,unit:"100 g"},
{name:"Tavuk Dünyası Çikolatalı Sufle (1 porsiyon)",kcal:468,protein:9.4,unit:"porsiyon"},
{name:"Tavuk Dünyası Çikolatalı Sufle (100 g)",kcal:360,protein:7.3,unit:"100 g"},
{name:"Tavuk Dünyası Tiramisu (1 porsiyon)",kcal:1047.4,protein:5.2,unit:"porsiyon"},
{name:"Tavuk Dünyası Tiramisu (100 g)",kcal:748.1,protein:3.7,unit:"100 g"},
{name:"Tavuk Dünyası Pastel de Nata (1 adet)",kcal:231.4,protein:3.3,unit:"adet"},
{name:"Tavuk Dünyası Pastel de Nata (100 g)",kcal:308.5,protein:4.4,unit:"100 g"},
{name:"Wafflecı Mini Pankek (3 cm, hafif çikolatalı, 1 adet)",kcal:35,protein:0.7,unit:"adet"},
{name:"Etli Ekmek (yarım porsiyon, tahmini)",kcal:400,protein:22,unit:"yarım porsiyon"},
{name:"Etli Ekmek (1 tam porsiyon, tahmini)",kcal:800,protein:40,unit:"porsiyon"},
{name:"Kıymalı patates patlıcan oturtma (100 g, zeytinyağlı)",kcal:160,protein:7,unit:"100 g"},
{name:"Kıymalı patates patlıcan oturtma (1 porsiyon - 250 g)",kcal:400,protein:18,unit:"porsiyon"},
{name:"Activia Sade Laktozsuz Probiyotik Yoğurt (1 kase - 100 g)",kcal:63,protein:3.7,unit:"kase"},

/* VOLKAN - YENİ EKLENENLER */
{name:"Karaköy böreği (100 g, tahmini)",kcal:330,protein:11,unit:"100 g"},
{name:"Etli nohut (1 porsiyon - 250 g, tahmini)",kcal:400,protein:20,unit:"porsiyon"},
{name:"Kızarmış hamsi (100 g, unlu, tahmini)",kcal:220,protein:23,unit:"100 g"},
{name:"Kızarmış hamsi (1 adet, küçük boy, unlu, tahmini)",kcal:22,protein:2.3,unit:"adet"},

{name:"Anne kurabiyesi (1 adet, tarifteki boyutta, tahmini)",kcal:185,protein:3,unit:"adet"},

{name:"Kestane (1 adet, orta boy, pişmiş)",kcal:50,protein:1.1,unit:"adet"},

{name:"Mozaik kurabiye (1 adet, 5 cm çap, tarifteki malzemelerle, tahmini)",kcal:140,protein:2,unit:"adet"},

/* TİFTİK TAVUK VE KANDİL SİMİDİ — değerler yaklaşık porsiyon değerleridir. */
{name:"Tiftik tavuk (100 g, derisiz, sade pişmiş)",kcal:170,protein:30,unit:"100 g"},
{name:"Tiftik tavuk (1 porsiyon - 150 g, derisiz, sade pişmiş)",kcal:255,protein:45,unit:"porsiyon"},
{name:"Kandil simidi (susamsız, 1 adet - yaklaşık 30 g)",kcal:130,protein:3,unit:"adet"},
{name:"Kandil simidi (susamlı, 1 adet - yaklaşık 30 g)",kcal:145,protein:3.5,unit:"adet"},

/* PİDE ÇEŞİTLERİ — 100 g ve orta boy yaklaşık 250 g tam pide değerleri; hamur, iç harç ve yağ miktarına göre değişir. */
{name:"Kıymalı pide (100 g, tahmini)",kcal:270,protein:12,unit:"100 g"},
{name:"Kıymalı pide (1 adet orta boy - 250 g, tahmini)",kcal:675,protein:30,unit:"adet"},
{name:"Kaşarlı pide (100 g, tahmini)",kcal:300,protein:13,unit:"100 g"},
{name:"Kaşarlı pide (1 adet orta boy - 250 g, tahmini)",kcal:750,protein:32.5,unit:"adet"},
{name:"Kuşbaşılı pide (100 g, tahmini)",kcal:250,protein:13,unit:"100 g"},
{name:"Kuşbaşılı pide (1 adet orta boy - 250 g, tahmini)",kcal:625,protein:32.5,unit:"adet"},
{name:"Peynirli pide (100 g, tahmini)",kcal:280,protein:12,unit:"100 g"},
{name:"Peynirli pide (1 adet orta boy - 250 g, tahmini)",kcal:700,protein:30,unit:"adet"},
{name:"Sucuklu kaşarlı pide (100 g, tahmini)",kcal:320,protein:15,unit:"100 g"},
{name:"Sucuklu kaşarlı pide (1 adet orta boy - 250 g, tahmini)",kcal:800,protein:37.5,unit:"adet"},
{name:"Karışık pide (100 g, tahmini)",kcal:300,protein:14,unit:"100 g"},
{name:"Karışık pide (1 adet orta boy - 250 g, tahmini)",kcal:750,protein:35,unit:"adet"},
{name:"Yumurtalı kıymalı pide (100 g, tahmini)",kcal:285,protein:13,unit:"100 g"},
{name:"Yumurtalı kıymalı pide (1 adet orta boy - 250 g, tahmini)",kcal:713,protein:32.5,unit:"adet"},

/* ÇORBA VE KURU DOLMALAR — ev yapımı tarif ve yağ miktarına göre yaklaşık değerler. */
{name:"Hazır domates çorbası (1 kase - yaklaşık 250 ml, hazırlanmış)",kcal:110,protein:2.5,unit:"kase"},
{name:"Hazır domates çorbası (100 ml, hazırlanmış)",kcal:44,protein:1,unit:"100 ml"},
{name:"Kuru biber dolması (pirinçli, 1 adet orta boy, tahmini)",kcal:75,protein:1.8,unit:"adet"},
{name:"Kuru biber dolması (pirinçli, 100 g, tahmini)",kcal:175,protein:3.5,unit:"100 g"},
{name:"Kuru patlıcan dolması (pirinçli, 1 adet orta boy, tahmini)",kcal:80,protein:2,unit:"adet"},
{name:"Kuru patlıcan dolması (pirinçli, 100 g, tahmini)",kcal:180,protein:4,unit:"100 g"},

/* LEZITA PİLİÇ ACILI KEBAP VE TAVUK TOPU — adet değerleri yaklaşık 25 g/adet varsayımıyla. */
{name:"Lezita Piliç Acılı Kebap (1 adet - yaklaşık 25 g)",kcal:54,protein:3.2,unit:"adet"},
{name:"Banvit Tavuk Topları (1 adet - yaklaşık 7,5 g)",kcal:19,protein:0.8,unit:"adet"},
/* ET SOTE — pişmiş 100 g için ortalama veri; etin yağ ve pişirme yağına göre değişir. */
{name:"Et sote (100 g, pişmiş, tahmini)",kcal:180,protein:19,unit:"100 g"},
/* Ev yapımı lavaş pizza: malzeme miktarına göre değişen tahmini değer. */
{name:"Ev yapımı lavaş pizza (1 bütün, karışık, tahmini)",kcal:650,protein:28,unit:"adet"},
{name:"Ev yapımı lavaş pizza (yarım, karışık, tahmini)",kcal:325,protein:14,unit:"yarım"},
];
