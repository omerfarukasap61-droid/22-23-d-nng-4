// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Cerrahi Bilimler 4. Döngü - 100 Soru)
const questions = [
  {
    "qNumber": "1",
    "question": "54 yaşında kadın hasta memede ağrı şikayeti ile başvuruyor. Fizik muayenede özellik tespit edilmeyen hastada çekilen mammografi sonucu BIRADS 0 olarak bildiriliyor. Hasta ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Ek görüntüleme gerekir. İlk olarak meme USG çekilmelidir.",
      "Hastada llave tetkik veya ek incelemeye gerek yoktur. 1 yıl sonra rutin mammografi çektirmesi yeterlidir.",
      "Analjezik reçete edilmesi yeterlidir. 3 hafta sonra kontrol önerilir.",
      "Ek görüntüleme gerekir. lik olarak meme MRG tercih edilmelidir",
      "Poliklinik kontrolü ile taburcu edilebilir. Kontrolde ağrısı devam eder ise meme biyopsisi istenmelidir."
    ],
    "correctAnswer": "Ek görüntüleme gerekir. İlk olarak meme USG çekilmelidir."
  },
  {
    "qNumber": "2",
    "question": "Aşağıdakilerden hangisi memenin atipisiz proliferatif lezyonlarından biri değildir?",
    "options": [
      "Duktal ektazi",
      "Intraduktal papillom",
      "Duktal epitelyal hiperplazi",
      "Kompleks sklerozan lezyon",
      "Sklerozan adenozis"
    ],
    "correctAnswer": "Duktal ektazi"
  },
  {
    "qNumber": "3",
    "question": "Foliküler tiroid kanseri ile İlgili aşağıdakilerden hangisi doğru değildir?",
    "options": [
      "Foliküler tiroid kanseri tanısı kapsüler veya vasküler invazyon varlığı ile konur. IIAB kesin tanıda oldukça etkindir.",
      "Foliküler tiroid kanseri iyot eksikliği olan bölgelerde daha sık görülür.",
      "Papiller kanserin aksine tanı anında lenf nodu metastazı sık değildir, ancak uzak metastaz bulunabilir.",
      "Foliküler tiroid kanseri genelde soliter tiroid lezyonlan şeklinde görülür.",
      "Foliküler tiroid kanseri, tiroid kanserlerinin % 10'unu oluşturur. lyot eksikliği olan bölgelerde daha sık görülür."
    ],
    "correctAnswer": "Foliküler tiroid kanseri tanısı kapsüler veya vasküler invazyon varlığı ile konur. IIAB kesin tanıda oldukça etkindir."
  },
  {
    "qNumber": "4",
    "question": "Tiroid bezine uygulanan ince iğne aspirasyon blyopsisi (İİAB) sonuçları ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "IIAB sonucu folliküler neoplazi olan hastalar için Bedhesta sisteminde beklenen malignite oranı 1-2%'dir. Herhangi bir cerrahi müdahale ya da takip gerektirmeyen bir durumdur.",
      "IIAB sonuçları Bethesda sınıflandırmasına göre 6 gruba ayrılır.",
      "IIAB sonucu nondiagnostik olan hastalar için beklenen malignite oranı 5-10% dur. Bu hasta grubu için önerilen en ideal yaklaşım 4-6 hafta sonra ultrason eşliğinde IIAB işleminin tekrarıdır.",
      "IIAB sonucu malign olarak bildirilen hastalar için beklenen malignite oranı 97-99%'dır. Cerrahi eksizyon önerilir ve genellikle tercih edilen total ya da totale yakın tiroidektomidir.",
      "IIAB sonucu AUS/FLUS olan hastalar için Bedhesta sisteminde beklenen malignite oranı 10-30%'dur. Bu hasta grubunun yönetiminde tekrar IIAB ya da moleküler testler ile sonraki adımlara karar verilmesi Önerilen algoritmalardandır."
    ],
    "correctAnswer": "IIAB sonucu folliküler neoplazi olan hastalar için Bedhesta sisteminde beklenen malignite oranı 1-2%'dir. Herhangi bir cerrahi müdahale ya da takip gerektirmeyen bir durumdur."
  },
  {
    "qNumber": "5",
    "question": "Ghrelin için aşağıda belirtilenlerden hangisi yanlıştır?",
    "options": [
      "Laparoskopik sleeve gastrektomi operasyonu sonrası ghrelin seviyeleri artar.",
      "Ghrelin seviyesi düşüklüğü kilo kaybına neden olur.",
      "Ghrelin mideden salgılanır.",
      "Açlık durumunda ghrelin seviyesi artar.",
      "Ghrelin önemli bir iştah arttıncıdır."
    ],
    "correctAnswer": "Laparoskopik sleeve gastrektomi operasyonu sonrası ghrelin seviyeleri artar."
  },
  {
    "qNumber": "6",
    "question": "Aşağıdaki morbid obezite cerrahisi tekniklerinden hangisi çoğunlukla malabsorbtif değildir?",
    "options": [
      "Sleeve gastrektomi",
      "Biliopankreatik diversiyon (BPD)",
      "Bilio-Pankreatik Diversiyon + Duodenal Switch (BPD-DS)",
      "Mini Gastrik by-pass",
      "SADI-S (Single Anastomosis Duodeno-lleal by-pass)"
    ],
    "correctAnswer": "Sleeve gastrektomi"
  },
  {
    "qNumber": "7",
    "question": "Organ nakil ile ilgili yukarıda belirtilen tanımlamalardan doğru olanların hepsi hangi seçenekte ifade edilmektedir? I-Ortatepik transplantasyon durumunda hasta organin çıkartılarak yerine dönor organın yerleştirilmesi gerakic II-Singenetik transplantasyons örnek olarak tek yumurta ikizleri arasında yapılan nakiller gösterilebilir. III-Heterotopik transplantasyon greftin normal anatomilk yerine nakledilmesidir. IV-Irogenetik transplantasyon ayru türden ancak farklı genetik yapılara sahip bireyler acasında yapılan nakillerdic V. Ototransplantasyon bür greftin ayrı bireyde bir anatomik bölgeden farklı bir anatomik bölgeye nakledilmesidir.",
    "options": [
      "I, II, III, V",
      "I, II, V",
      "I, V",
      "I, II, III, IV",
      "I, II, IV, V"
    ],
    "correctAnswer": "I, II, III, V"
  },
  {
    "qNumber": "8",
    "question": "Sekonder hiperparatiroidizm ile ilgili aşağıda verilen bilgilerden yanlış olanı işaretleyin?",
    "options": [
      "Uygulanacak cerrahi tortavi tăm parabrod bezionim parması şeklinde olmalıdır",
      "Anmış parateroid hormonu fonksiyonu ble yıldan fazia dewen ettiği durumlanta cerrahi tedavi gerakebilir",
      "Renal transplantasyondan sonra bir yıl süreyle otonomi kazanmış atmış paratiroid fonksiyonu devam edeblir",
      "Bulpulan prmer hiperparatiroidizme aynı karakterdedir",
      "Sekondar heperparatiroidizm gonelikle yapian rumal transplantasyona bobnikten katsiyum kaçağının docellenesiyle ortaya çıkar"
    ],
    "correctAnswer": "Uygulanacak cerrahi tortavi tăm parabrod bezionim parması şeklinde olmalıdır"
  },
  {
    "qNumber": "9",
    "question": "Primar hiperparatiroidinin (PHPT) renal komplikasyonları ile ilgili olarak aşağıda verilen bilgilerden yanlış olanı İşaretleyin?",
    "options": [
      "Hastalann %50-75 inde böbrak top αδελ",
      "Olguların %00 inde böbrek tonksiyon hazukluğu vardır",
      "Nofokatsinoziall hisstataon PHIFT",
      "Kronik hiperkalemil politürü, polidipsi ve öktün управни",
      "Hipertansiyon PHPTlerin %50 Indo verdir"
    ],
    "correctAnswer": "Hastalann %50-75 inde böbrak top αδελ"
  },
  {
    "qNumber": "10",
    "question": "Insizyonel Herniler ile ligili olarak aşağıda verilen bilgilerden yanlışı işaretleyin?",
    "options": [
      "Bu hamiler bomen daima ameliyattan sonra ay içinde ortaya çıkarlar",
      "Todavileri genellikle açık yada laparoskopik mesh Uygulamasıyla yapr",
      "Genellikle geniş defektii olduklarından inkansensyon ve strongülasyon olasılıklan daha azdır",
      "Yerleşimleri eski insizyonun yapıldığı yerderdir",
      "Tüm abdominal operasyon geçiren hastalanı yaklaşık %14 dünde görülürter"
    ],
    "correctAnswer": "Bu hamiler bomen daima ameliyattan sonra ay içinde ortaya çıkarlar"
  },
  {
    "qNumber": "11",
    "question": "Femoral herniler için yanlış olanı işaretleyiniz?",
    "options": [
      "Anteriorda conjuan tendon yer alır",
      "Femoral kanaldan çıkañar",
      "Medialde taklimar ligament butunur",
      "Lateralde feminal ven vardır",
      "Posteriorda Cooper ligament yer alır"
    ],
    "correctAnswer": "Anteriorda conjuan tendon yer alır"
  },
  {
    "qNumber": "12",
    "question": "Akut apandisit'in fizik muayene bulguları ile tanı konulmasımda doğruluk oranı erişkinlerde hangi yüzde aralığındadır?",
    "options": [
      "70-90",
      "%10-30",
      "30-50",
      "50-70",
      "%100"
    ],
    "correctAnswer": "70-90"
  },
  {
    "qNumber": "13",
    "question": "Akut apandisit in fizik muayene bulgulan ile tanı konulmasında doğruluk oranı çocuklarda hangi yilzde aralığındadır?",
    "options": [
      "50-70",
      "10-30",
      "G30-50",
      "70-90",
      "%100"
    ],
    "correctAnswer": "50-70"
  },
  {
    "qNumber": "14",
    "question": "Akut apandisit ameliyatının tarihaal gelişimi sırasında aşağıdakilerden hangi olay amellyathane koşullanın ve antiseptik prensipterin Joseph Lister tarafından tanımlanması öncesine tarihlenmektedir?",
    "options": [
      "1736, ilk apandektomi (Cladius Amyano)",
      "1886; akut apandisit adlandirmasi (R.H. Fitz)",
      "1889, akut apandisitio erken apandektomi tarifi ve geniş kabul gören teknik (Charles McBumey)",
      "1983; таракськоpik spandektomi (Semm)",
      "Hichin"
    ],
    "correctAnswer": "1736, ilk apandektomi (Cladius Amyano)"
  },
  {
    "qNumber": "15",
    "question": "Sağ üst kadran ağrısı, bulantı ve kusma şikayeti ile başvuran hastanın yapılan kan biyokimyası incelernesi normal sınırlarda rapor ediliyor. Kan sayımında beyaz küresi 8900 /mikro litre, nötrafil yüzdesi 75, C-reaktif proteini 25 mg/di rapor ediliyor. Yapılan ultrasonografik batin incelenmesinde safra kasesi boyutları normal sınırlarda izlenip duvar kalınlığı 5 mm ölçülüyor, İçerisinde taş veya çamur gözlenmiyor Aşağıdaki yaklaşımlardan hangisi yanlıştır?",
    "options": [
      "Hepsi",
      "Hasta dertal yatimamalı ve kolesistektomi yapıtımalıdıc",
      "Hasta derhal yatımimali ve endoskopik retrograt kolanjiopankrotografi ile safra yollari değerlendevanedic",
      "Hasta derhal yatınimali ve perkütan kolénistontoni işlemi yapilmahd",
      "Hasta yatırrimamalıdır. Her hangi bir tedaviye ihtiyaç gerektiren bir tablo bulunmamaktadır"
    ],
    "correctAnswer": "Hepsi"
  },
  {
    "qNumber": "16",
    "question": "Şiddetil karın ağrısı, bir defa kuama lle acte bepxuran 52 yaşındaki hastada vital bulguları ates: 39.7, Nabız: 130, KB: 100/50 mmHg, kann muayenesinde özellikle karmın Dat kısmında yaygın hassasiyet, rijiane mevcuttur. Laboratuvar fetkiklerinde Hb:10g/100ml, Total bilirubin 8.2mg/100ml, Dinskt bilirubin 5.3mg/100ml, SGOT:75mg/100ml, SGPT:85mg/100ml serum amilaz 250 ünite/100ml, batın Usi grafisinde safra kenade birkaç adet akoustik gölge oluşturan akojanik dansiteler mevcuttur, ayı zamanda koledok çapı 12 mm aktuğu dikkati çekmektedir. Bu hastada aşağıdaki mudahelerden hangisi daha uygundur?",
    "options": [
      "ERCIP ve koledok drma",
      "Acil kolesistektomi",
      "Sivi ve elektrolit mplasmani, kan thamakizyono v kuşak sefalospori",
      "Act kolesáttami",
      "Acil kolesintektomi ve koledokotomi"
    ],
    "correctAnswer": "ERCIP ve koledok drma"
  },
  {
    "qNumber": "17",
    "question": "Şiddetli kaın ağrısı, bir defa kusma ile acile başvuran 82 yaşımdaki hastada vital bulguları ateş: 39.7, Natio 130, KB: 100/50 mmHg, karın muayenesinde özellikle karnın üst kısmında yaygın hassasiynt, rijidite mevcuttur Laboratuvar tetkiklerinde Hb: 10g/100ml, Total bilirubin 8.2mg/100ml, Direkt bilirubin 5.3mg/100ml, SGOT:75mg/100ml, SGPT:85mg/100ml, serum amilaz 250 ünitel100ml, batin US grafisinde safra kesede birkaç adet akoustik gölge oluşturan ekojenik dansiteler mevcuttur, ayni zamanda koledok çapı 12 mm olduğu dikkati çekmektedir. Bu hastada tarı olarak aşağıdakilerden hangisi daha uygundur?",
    "options": [
      "Akut kotanill",
      "Akut kolesimul",
      "Akut viral hepatit",
      "Akut pankreatit",
      "Alkul hemolitik anami"
    ],
    "correctAnswer": "Akut kotanill"
  },
  {
    "qNumber": "18",
    "question": "Aşağıdakilerden hangisi herediter mide kanserinde en sik görülen genetik bozukluktur?",
    "options": [
      "catherm rayons",
      "оніекуоти",
      "APC",
      "COX-2 amplikasyonu",
      "Cert B2 opsyonu"
    ],
    "correctAnswer": "catherm rayons"
  },
  {
    "qNumber": "19",
    "question": "Aşağıdakilerden hangisi Mide Esas (Chief) hücrelerinden salınır?",
    "options": [
      "Pepsinajen",
      "Gastrik as",
      "Mukus",
      "Gastrin",
      "Intrmosok"
    ],
    "correctAnswer": "Pepsinajen"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdakilerden hangisi özofagusun mide sıvısına artmış marsıziyesini göstermede diğerlerinden daha onemlidir?",
    "options": [
      "phl mitm",
      "Impedans",
      "Capfingus travel santigrafisi",
      "Czofiigedi manometre",
      "Eniótsskopi"
    ],
    "correctAnswer": "phl mitm"
  },
  {
    "qNumber": "21",
    "question": "Yutma fizyolojisinde aşağıdaki olaylar hangi sara lle oluşur? 1. Dilin yukarıya harakati 2. Hyoidin yükselmesi 3. Yumuşak damağım yükselmesi 4. Larinksin yükselmesl 5. Epiglottisin kapanmas",
    "options": [
      "1-3-2-4-5",
      "1-2-3-4-5",
      "5-4-3-2-1",
      "5-1-2-34",
      "1-3-4-5-2"
    ],
    "correctAnswer": "1-3-2-4-5"
  },
  {
    "qNumber": "22",
    "question": "Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlışte?",
    "options": [
      "GIS kanaması düşünülen hastada rektal luge fizik muayenerin önemli bir parçası değildir",
      "Anal kanalda ote gelen kitle olup olmadığı боделенотолuridir,",
      "Fokal inkontinana durumlarında anal sfinkterlerdeki kan tonusu değerlendirilmelidir",
      "GIS Kanvatsastan süphelenilen hastalarda hematokeza ve ya melena olup olmadığı değerlendirilebilir",
      "stem oncosi hastays muyenenin nasıl yapılacağı neden yapacağı konusunda bilgi verilmelidir"
    ],
    "correctAnswer": "GIS kanaması düşünülen hastada rektal luge fizik muayenerin önemli bir parçası değildir"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdaki İfadelerden doğru olanı işaretleyiniz",
    "options": [
      "40 yaş üzerindeki hastaların mamografi ile yıllık laranması erken meme kanseri fanısı açısından çok onpmidir",
      "Kadınlarda memade ele gojen kitle olunca ilk olarak moma MR çekilmelidir",
      "Meme kansen tanısı koyabilmek için mutlaka meme MF çokmek gereki",
      "Moma kanserinin en aik ve en yaygın belirtisi memo",
      "Meme kansert lanisi konutan kadınlarda on sik hastaneye başvuru nodeni, kanli meme başı akıntres olmasahe"
    ],
    "correctAnswer": "40 yaş üzerindeki hastaların mamografi ile yıllık laranması erken meme kanseri fanısı açısından çok onpmidir"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdakileriden hanglel paralitik ileus etlyolojisinde Yer almaz?",
    "options": [
      "Invajinasyon",
      "Abdominal opeгалий",
      "Karm travması",
      "Renar koik",
      "Hipopotasemi"
    ],
    "correctAnswer": "Invajinasyon"
  },
  {
    "qNumber": "25",
    "question": "Aşağıdakilerden hangisi ekstrahepatik kolestaz nedenlerinden değildir?",
    "options": [
      "Kronik hepatit",
      "Koledokolitiazis",
      "Kolanjiokarsinom",
      "Primer skinrozan kotanjit",
      "Kronik pankreatit"
    ],
    "correctAnswer": "Kronik hepatit"
  },
  {
    "qNumber": "26",
    "question": "Bulantı, kusma, gaz ve gayta çıkaramama şikayetleri olan 77 yaşında erkek hastada fizik muayenede solda daha belirgin olmak uzere batında yaygın distansiyon, yaygın hassasiyet defans ve rebaund mevcut. Ateşi 39 C olarak ölçülmüş. Kan değerlerinde lökosit sayımi 22000/mm. Ayakta direk batın grafisinde kahve çekirdeği manzarası mevcut. Bir sonraki adım olarak aşağıdakilerden hangisi en uygundur?",
    "options": [
      "Acil laparotomi",
      "Laksatif verilmeni",
      "Baryum onoma yapılmas",
      "Sigmoidoskopi",
      "Peritoneal lavaj"
    ],
    "correctAnswer": "Acil laparotomi"
  },
  {
    "qNumber": "27",
    "question": "1-Periklst vücudun kiste karşı gösterdiği reaksiyon sonucu, an dışta kisti çevenlayan kanaga alt ble fihrine adventisyal tabakadir II-Egranulosus'un neden olduğü kinterak akciğerde gözükür III-Kist hidatik çoğu zaman asemptomatikSi IV-Laboratuvarda lokositor ve eozinofili sablonu hakimdh V-Barolojik testler lam ve takipte önemlidir Negatif olması klat hidatik tarım dışlar Kist hidatik ilgili yokarıdaki ifadelerden doğru olantarın hepsinin bir arada bulunduğu seçenek hanglaldir?",
    "options": [
      "I, III, IV",
      "I, II, III, V",
      "I, III, V",
      "I, IV",
      "I, II, V"
    ],
    "correctAnswer": "I, III, IV"
  },
  {
    "qNumber": "28",
    "question": "1-Internal hemoroid, anal kanalın 173 prokalmal kısmından, squamoz epitalle örtülü bölgesinden gelişir. II-Kabızlık, diyare, gebelik, doğum vb durumlar hemoroidal hastalığa predispozasyon oluşturan faktörlerdendir III-Hemoroidal hastalıkta kanama parlak kırmızı renkli, genellikle ağrık, defekasyon esnasında ve takiben plugur IV-Evre 3 hemoroidal hastalıkta hemoroid pakeler sürekli dışarıda va irraduktabidir V- Hemoroidal hastalıkta tedavinin ana kurali konstipasyonun, dolayısıyla kınmanın önlenmesidir. bunun için yumuşak kıvamda bol dışkı yapmalarının sağlanması gereklidir. Hemoroidal hastalık ile ilgili yukarıdaki bilgilerden doğru olanların hepsinin bir arada verildiği seçenek hangisidir?",
    "options": [
      "II, V",
      "V",
      "LILI IV V",
      "TIL V",
      "III, IV, V"
    ],
    "correctAnswer": "II, V"
  },
  {
    "qNumber": "29",
    "question": "Rektal pradapsus ilgill aşağıdakilerden hangisi",
    "options": [
      "Ben yata daha sık göal",
      "Reidun duvarının bile kami yn da tüm çaresiyte defekasyun ammnda anilsan digarı soğru çıkmasıdır",
      "Rektumn bağarmın ve pelvik tabiais kaslarının zaalyst veids",
      "Mimparta, krok pussyon, an dlyam, proktitis roktar probaguna predispozasyon oluşturan durumiar armsantadin",
      "Fryktan Goldberg mallyan raktel protapsus tamirinde vygularsan abdominal surmată gripavardım biridia"
    ],
    "correctAnswer": "Ben yata daha sık göal"
  },
  {
    "qNumber": "30",
    "question": "Anal apes lie ligill asağıdaki ifadelerden hangisi vanlistir?",
    "options": [
      "En sık gözüken ansi apse isMorektal apredir",
      "Anal spre gelişen hastwarın %15-40 intia fistill gelişa Anal apse noll cermati müdahale gemkembe durumdur.",
      "Apserwi hiali ve sloğru cerrahi teknikin bogatiması garekit",
      "Erkak cinsiyette naha sık gözükide",
      "Arcs prvresinde bulunan salgı bezlerinin eedisksiyonundan kaynaklanır."
    ],
    "correctAnswer": "En sık gözüken ansi apse isMorektal apredir"
  },
  {
    "qNumber": "31",
    "question": "Rektum kansari ile Agili aşağıdaki ifadelerden hangisi vaniştır?",
    "options": [
      "Ajneri tutmuş rektum kavsan cermahiminde sfinicarierin skatze ndemk kalci kolostomi açılanı operasyonun time Hartmann Prosedürüdür",
      "Pen evre rektum kaneel olan hastalarda kanser cekam boşluğuna ve peritona yayılmasına petonnal karsinomaine denir.",
      "T3-4 N1.MO olan hastalarda neoadjuvan Komoradyoterapi (NKRT) tedaviye başlarım.",
      "Ewetemi tümörün düvardaki denntağı, leaf duğumu ve vaak metastaz doğumendinimesi to yapılır,",
      "Bamak alışkanlıklarında uğişme, tanesmus ve rektal Aanama ik bugu olatice"
    ],
    "correctAnswer": "Ajneri tutmuş rektum kavsan cermahiminde sfinicarierin skatze ndemk kalci kolostomi açılanı operasyonun time Hartmann Prosedürüdür"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdaki kolorektal bölge kanserlerinden hangisi gizli Kanama ve anamiye an sik sebep olur?",
    "options": [
      "S koon kanseri",
      "Rektum kaпенн",
      "Sol kolon kanser",
      "Transvers kolon kanseri",
      "Sigmold kolon kansen"
    ],
    "correctAnswer": "S koon kanseri"
  },
  {
    "qNumber": "33",
    "question": "Postpartum kanamada kanama miktarının tespitinde en duyarlı yöntem hangisinde verilmiştir?",
    "options": [
      "Arterial-vende satirasyon farkı",
      "Kan hemoglobin düzeyi",
      "Kan hematokrit diüzzyi",
      "Vaginal kanama miktan",
      "Hipotansiyon/taskardi derecesi"
    ],
    "correctAnswer": "Arterial-vende satirasyon farkı"
  },
  {
    "qNumber": "34",
    "question": "Monsel solusyomi kolposkopi de hangi amaçla Kullande?",
    "options": [
      "Kanamayı dumtumik",
      "Servikal displastik hücrelerin tespit",
      "Vaginal displastik hörnslerin lespiti",
      "Vulvar displastik hücrelerin tüspilti",
      "Servikal metaplastik hücrelerin tespill"
    ],
    "correctAnswer": "Kanamayı dumtumik"
  },
  {
    "qNumber": "35",
    "question": "35 yaşımda kadın, 5 yıllık evli olup çocuk isteği nedeni ile 1 yıldır tedavi görmektedir. Daha önce 30 günde bir adet görürken son adetinin 3 gün gecikmesi nedeni ile polikliniğe başvuruyor. Buna göre aşağıdakı verilen tetkiklerden hangisi öncelikte istenmez?",
    "options": [
      "Kanda LH tetkiki",
      "Kantia progesteron tetkik",
      "Kanda FSH tetkiki",
      "TSH tetkiki",
      "Kanita HCG testi"
    ],
    "correctAnswer": "Kanda LH tetkiki"
  },
  {
    "qNumber": "36",
    "question": "Menstruasyon kanamasımın 80 ml ten tarte siması aşağıdakilerden hangisiyle ifade edilir?",
    "options": [
      "Memen",
      "Hipomenone",
      "Cigamemom",
      "Polimenore",
      "Meteorni"
    ],
    "correctAnswer": "Memen"
  },
  {
    "qNumber": "37",
    "question": "Aşağıdakilerden hanglai postpartum enfekalyonlardan degildir?",
    "options": [
      "Rini",
      "Endometri",
      "Tromboflebit",
      "manlit",
      "Alelektazi"
    ],
    "correctAnswer": "Rini"
  },
  {
    "qNumber": "38",
    "question": "Anormal vaginal kanama sebebinin polip olduğunu düşünüyorsak aşağıdakilerden hangisiyle İlişkili olduğunu varsayarız?",
    "options": [
      "cervix",
      "vagen",
      "vulva",
      "tuba",
      "over"
    ],
    "correctAnswer": "cervix"
  },
  {
    "qNumber": "39",
    "question": "Aşağıdakilerden hangisi fetal büyüme kısıtlılığı nedeni değildir?",
    "options": [
      "Matemal obezite",
      "Plasenter disfonksiyon",
      "Kromozom anomalisi",
      "Fetal anomali",
      "Konjenital Enfeksiyonlar"
    ],
    "correctAnswer": "Matemal obezite"
  },
  {
    "qNumber": "40",
    "question": "Aşağıdaki kontraseptif yöntemlerden Hangisinin emziren kadmlarda uygun değildir?",
    "options": [
      "Komtene on колелаверот (",
      "Rahim lang",
      "Mini p",
      "Serucap",
      "Kondom"
    ],
    "correctAnswer": "Komtene on колелаверот ("
  },
  {
    "qNumber": "41",
    "question": "Aşağıdakilerden hangisi plasenta dokойтал komplikasyontarından değildik",
    "options": [
      "Fetal makrosemi",
      "Dissemina lotravesker koagulasyon:",
      "Couvelier uterus",
      "Fetal hipoksi veya ki",
      "Cigohydramnic"
    ],
    "correctAnswer": "Fetal makrosemi"
  },
  {
    "qNumber": "42",
    "question": "Aşağıdakilerden hangist distozi nedenlerinden değildir?",
    "options": [
      "Fistuson occiput antenor prezentasyonu",
      "Fessun ргезеліндуппи",
      "Makrazomik",
      "Koryaamnioni",
      "Fetusun caiput transvers prezentasyonu"
    ],
    "correctAnswer": "Fistuson occiput antenor prezentasyonu"
  },
  {
    "qNumber": "43",
    "question": "Aşağıdakilerden hangiai elektronik fetal kalp hizz monitorizasyonunda/NST de basaline kalp hızından oluşan dalgalanmaları tanımlar ?",
    "options": [
      "Varyabilite",
      "Reaktivite",
      "Deuterasyon",
      "Akselerasyon",
      "Non-reaktivita"
    ],
    "correctAnswer": "Varyabilite"
  },
  {
    "qNumber": "44",
    "question": "Fetal umblakal kord basis sortik baroreseptor yanama bağlı hangi bulgu fetal kalp him monitorizasyonunda saptanır?",
    "options": [
      "Variable dession",
      "coselerastiyon",
      "Erken donetecanyon",
      "Varyabilito azalman",
      "Varyabilita artışı"
    ],
    "correctAnswer": "Variable dession"
  },
  {
    "qNumber": "45",
    "question": "Doğum eylemi sırasında fetal hipoksi/aortik kemoresaptör uyarıya bağlı hangi bulgu fetal kalp hizi monitorizasyonunda saptanır?",
    "options": [
      "Geç deselerasyon",
      "Erken demalirasyon",
      "Vanable desalerasyon",
      "Akselerasyon",
      "Varyabilite arti"
    ],
    "correctAnswer": "Geç deselerasyon"
  },
  {
    "qNumber": "46",
    "question": "MgSO4 tedavisi verilen bir eklamptik gebede, serum magnezyum seviyesi 16 mg/dL olduğunda aşağıdakilerden hangisinin olması beklenir?",
    "options": [
      "Kardiyopulmonor arrest",
      "Patelis refñaksinin kayta",
      "Solunum depresyonu",
      "Hipcitanslyon",
      "Olgún"
    ],
    "correctAnswer": "Kardiyopulmonor arrest"
  },
  {
    "qNumber": "47",
    "question": "Aşağıdakilerden hangisi preeklampsi tanısı koyduran kriterlerden biri değildir?",
    "options": [
      "Odom",
      "Hipertansiyon",
      "Proliant",
      "Trombositoient",
      "Karaciğer szimerinde yükselme"
    ],
    "correctAnswer": "Odom"
  },
  {
    "qNumber": "48",
    "question": "Preeklampsi için aşağıdakilerden hangisi yanlış olarak Ifade edilmiştir?",
    "options": [
      "Tamaı için proteinütinin olması şarttır.",
      "Tüm gebeliklerde gelişmekle bidikte nullipartanta daha suktır",
      "Ektamplik krtzen sık doğum öncesi dönemde gelişie",
      "Bilinen en etkin tedavisi doğumdur.",
      "Plasenta dekolmanı riski normalden fazladır"
    ],
    "correctAnswer": "Tamaı için proteinütinin olması şarttır."
  },
  {
    "qNumber": "49",
    "question": "Pre-eklampsi olan gebelerde maternal mortalitey arttıran en önemli komplikasyon aşağıdakilerden hangisidir?",
    "options": [
      "Intrasarebral kanama",
      "Plasenta dekolinum",
      "Karaciğer enzimlerinde yükselme",
      "Akut böbrek yetmezliği",
      "Trombositopeni"
    ],
    "correctAnswer": "Intrasarebral kanama"
  },
  {
    "qNumber": "50",
    "question": "HPV Infeksiyonunun sitopatolojik incelemede patognimonik özelliği hangisidir?",
    "options": [
      "Kolositoz",
      "Parakeratoz",
      "Spongiozis",
      "Akantozis",
      "Hiçbin"
    ],
    "correctAnswer": "Kolositoz"
  },
  {
    "qNumber": "51",
    "question": "Hangi jinekolojik kansere karşı aşı geliştirme çalışmaları yapılmaktadır?",
    "options": [
      "Serviks",
      "Tuba",
      "Endometrium",
      "Vulva",
      "Over"
    ],
    "correctAnswer": "Serviks"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdakilerden hangisi invaziv serviks kanseri için uyarıcı olacak kolposkopi bulgularından değildir?",
    "options": [
      "Ektropion",
      "Servikste kıvrımlı, düzensiz seyir gösteren atipik damarlar",
      "Temasla kanamalı, ülsere, düzensiz alan varlığı",
      "Lugol negatif alanlar",
      "Asetik asit ile beyaz boyanan alanlar"
    ],
    "correctAnswer": "Ektropion"
  },
  {
    "qNumber": "53",
    "question": "Döllenmeden sonra uterusa Implante olan yapı aşağıdakilerden hangisidir?",
    "options": [
      "Blastosist",
      "Zigot",
      "Morula",
      "Blastomer",
      "Gastrula"
    ],
    "correctAnswer": "Blastosist"
  },
  {
    "qNumber": "54",
    "question": "Son adet tarihine göre 36. gebelik haftasında olan ve su gelişi şikayeti ile tarafımıza başvuran hastanın NST'si gösterildiği gibidir. Hastaya bundan sonraki yaklaşım için aşağıdakilerden hangisi en uygundur?",
    "options": [
      "Acil sezaryen ile doğum",
      "Hemen doğum indüksiyonu ile normal doğum",
      "37. gebelik haftasına kadar beklenip 37. gebelik haftasında iken doğum indüksiyonu",
      "37. gebelik haftasında iken sezaryen ile doğum",
      "40. gebelik haftasında iken sezaryen ile doğum"
    ],
    "correctAnswer": "Acil sezaryen ile doğum"
  },
  {
    "qNumber": "55",
    "question": "Aşağıdakilerden hangisi Candida vajiniti İçin doğru İfade/ifadeleri yansıtmaktadır? I- Vajinal $ph>4.5^{\prime}$ dur. II- Peynir kesiği şeklinde tipik vajinai akıntı mevcuttur. III-En sik etken; Candida glabrata 'dır. IV- Vulvar kaşıntı ve ağrı ile birliktedir.",
    "options": [
      "II, IV",
      "I, II",
      "I, II, IV",
      "II, III, IV",
      "1, II, III, IV"
    ],
    "correctAnswer": "II, IV"
  },
  {
    "qNumber": "56",
    "question": "Serklaj aşağıdakı hangi durum için kontrendike değildir?",
    "options": [
      "20 mm servikal uzunluk $+<37$ gebelik haftası erken doğum öyküsü",
      "erken membran rüptürü",
      "ölü fetus",
      "anomaliii fetus",
      "$11-14$ tarama testi uygulanmamış fetus"
    ],
    "correctAnswer": "20 mm servikal uzunluk $+<37$ gebelik haftası erken doğum öyküsü"
  },
  {
    "qNumber": "57",
    "question": "Aşağıdakilerden hangisi Pelvik Taban Disfonksiyonu İçin risk faktörlerinden değildir?",
    "options": [
      "Siyah ırk",
      "Kontrolsüz diyabet",
      "Geçirilmiş pelvik taban cerrahisi",
      "Hipoestrojenemi",
      "lleri yaş"
    ],
    "correctAnswer": "Siyah ırk"
  },
  {
    "qNumber": "58",
    "question": "Doğum eylemi sırasında fetal başın basıya uğramasına bağlı hangi bulgu fetal kalp hızı monitorizasyonunda saptanır?",
    "options": [
      "Erken deselerasyon",
      "Geç deselerasyon",
      "Variable deselerasyon",
      "Akselerasyon",
      "Varyabilite artışı"
    ],
    "correctAnswer": "Erken deselerasyon"
  },
  {
    "qNumber": "59",
    "question": "Aşağıdakilerden hangisi postpartüm an aik görülen enfeksiyonlardan değildir?",
    "options": [
      "Rinit",
      "Endometrit",
      "Üriner enfeksiyon",
      "Pnömoni",
      "Atelektazi"
    ],
    "correctAnswer": "Rinit"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdaki ultrasunengrafi bulgulardan hangisi monokaryanik ikiz gabellk açıamdan en güçlü Indikatürdür",
    "options": [
      "Aymombras kangeni 1 mm olmaal",
      "Lambda işareti",
      "Koryodane",
      "Erken gabelky yok",
      "Ekkase"
    ],
    "correctAnswer": "Aymombras kangeni 1 mm olmaal"
  },
  {
    "qNumber": "61",
    "question": "Normal doğum eyleminde fetusun expulalyonun da an etkili kuvvet hangisinde doğru verilmiştir?",
    "options": [
      "Malemal letraabdominal basing",
      "Kormantrasyo",
      "Senkarme",
      "tense kontraksiyontan",
      "Servikal açılma"
    ],
    "correctAnswer": "Malemal letraabdominal basing"
  },
  {
    "qNumber": "62",
    "question": "Ikiz normal dogum eyleminde ortalama beklenen maternal kan kaytı ne kadardır?",
    "options": [
      "1000 m",
      "50",
      "750",
      "250",
      "1500"
    ],
    "correctAnswer": "1000 m"
  },
  {
    "qNumber": "63",
    "question": "Normal doğum eyleminde her bir uterin kontrakslyonda amniotik arviya uygulanan basmcin ortalama miktarı hangisinde doğru verilmiştir?",
    "options": [
      "40 mmHg",
      "200 mm Hg",
      "100 mm Hg",
      "10 mm 110",
      "1mm Hg"
    ],
    "correctAnswer": "40 mmHg"
  },
  {
    "qNumber": "64",
    "question": "Maalf postpartum kanaması olan olguda masif transfüzyon yapıldığı durumda hangi kan tetkiki takibine öncelikte gereksinim yoktur?",
    "options": [
      "Kreatinin",
      "Kalsiyum",
      "Hematokrit",
      "INR",
      "Potaeyum"
    ],
    "correctAnswer": "Kreatinin"
  },
  {
    "qNumber": "65",
    "question": "Aşağıdaki llaç gruplarından hangisi Benign Prostat Hiperplazisi (BPH)nin semptomatik tedavisinde Kullanılmamaktadu?",
    "options": [
      "Antienflamatuartar",
      "Altablokörner",
      "Antimoskannikler:",
      "5 alfa rodüktaz enzim inhibitблей.",
      "PDES enzim inhibitories"
    ],
    "correctAnswer": "Antienflamatuartar"
  },
  {
    "qNumber": "66",
    "question": "BPH ile ilgili asağıdakilerden hangisi doğrudur?",
    "options": [
      "60'lı yaşlardaki erkeklerin %60'ında BPH'a bağlı semptomlar mevcuttur.",
      "Medikal Todavide ala-blokör kaçuat hastalığın progmyonunu yavaşlatılar",
      "aydan uzun suvedir alla mnaktaz inhibuörü kullanan hastalann senam PSA değerlernte har değişiklik olmaz",
      "Havsinde k seçenek TUR-Poperimyondur",
      "Yaş andiko leyding hümleninden salgılanan Jestatheron düzzyeri azaldığından prevalanar da zalmalitadir"
    ],
    "correctAnswer": "60'lı yaşlardaki erkeklerin %60'ında BPH'a bağlı semptomlar mevcuttur."
  },
  {
    "qNumber": "67",
    "question": "AAST renal hasar dereceleme skalasma göre aşağıdakilerden hangiai doğru değildir?",
    "options": [
      "Grada til böbrek yaralanmasında kirar ekstravazasyonu olur",
      "Grade böbrek yaralanması subkapsdier herrsatomu Taninfar",
      "Grade il böbrek yaralannuasında korteks lanerasyonu cmden küçüktür",
      "Renal pedikül kopmam Grade V olarak sınıflandınbr",
      "Içinde hematom äe birlikte segmental renal arter voya von hasari Grade IV olarak sarutlandırır"
    ],
    "correctAnswer": "Grada til böbrek yaralanmasında kirar ekstravazasyonu olur"
  },
  {
    "qNumber": "68",
    "question": "Genitoüriner sistem travmaları ile ilgili aşağıdaki Ifadelerden hangisi doğrudur?",
    "options": [
      "Penil fraktür algulanıda penis sağlam kavemöz cisim kısmına doğru eğilmiştir.",
      "Posterior úretra travmasının en sik nedeni iyatrojenik travmalordir",
      "Mesanenin piiritoneal yüzündeki böyük niptürter geniş lumen sonda ile konservatif tedavi edilebille",
      "Ureter travmalannın çoğu ateşli silah yaralanmalan nedeniyle gelişi",
      "Derece 3 böbrek yaralanmalannda laserasyon toplayıcı sistemo uzanır"
    ],
    "correctAnswer": "Penil fraktür algulanıda penis sağlam kavemöz cisim kısmına doğru eğilmiştir."
  },
  {
    "qNumber": "69",
    "question": "узрілий попspesifik toplom kökanil ürinar sistem enfeksiyonu geilsan bir kız çocuğunda OSE tedavisinde aşağıdaki antibiyotiklenn hangisi bell/t dozlarda kullanılamaz",
    "options": [
      "Spmokasin",
      "Settrikpon 50-75 mgggin",
      "Timetopmn",
      "Sutumkalm 20-40 лю",
      "Gentamisi 5-7.5 mg/kg"
    ],
    "correctAnswer": "Spmokasin"
  },
  {
    "qNumber": "70",
    "question": "Aşağıdakilerden hangisi Yenidngan dönemi Urinar Sistem Enfeksiyonu (USE) butgulanından değildir?",
    "options": [
      "Dizün",
      "Uzanus sarimk",
      "Hipotermi",
      "Alos",
      "Kusma"
    ],
    "correctAnswer": "Dizün"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdaki CYBE dan hangisinde yapılan fizik muayenede genital bölgede bulunan papüller zaman İçinde tipik olarak ortası çökük veziküller şəklini alarak sonrasında üleanrionir?",
    "options": [
      "Genital Herре",
      "Sankrot",
      "Lenforonuloma Venerum",
      "Genital Siz",
      "Conduloma Accumimała"
    ],
    "correctAnswer": "Genital Herре"
  },
  {
    "qNumber": "72",
    "question": "Aşağıdakilerden hangisi Cinsal yolla bulaşan: enfeksiyonlardan (CYBE) Lenfogronulama Venerum'a neden olan patojendir 7",
    "options": [
      "Clamydia Trachomalls",
      "Treponema Pallidum",
      "Human Papilloma Virus (özellikle Tip ve Tip 11)",
      "Herpes Simpleks Virüs",
      "Heamophilus Ducrel"
    ],
    "correctAnswer": "Clamydia Trachomalls"
  },
  {
    "qNumber": "73",
    "question": "UÇEP 2021 de Obstrüktif Üropati le lişkilendirilmeyen semptom hangisidir?",
    "options": [
      "Rak",
      "Kokan",
      "Cvik",
      "ldrar retanilyonu",
      "Kadakn"
    ],
    "correctAnswer": "Rak"
  },
  {
    "qNumber": "74",
    "question": "Obstüktif Gropatiyle ligill aşağıdaki ifadelerden hangisi doğru değlidir?",
    "options": [
      "Akut üriner zatansiyonlar genellikle asamptomatikte",
      "Üstünnar stem obsirüksiyonunda kolik olabile",
      "Suprapubik aspirasyon yaparken sterilite sartana ozen goetenimek",
      "PH'ya bağa infravizikal obstruksiyon kannda kittye kronik böbrek yetmezingeve neden olabili",
      "Hastaran kandığı kaçtar da potansiyel bir relansiyon saboti larak akta tutulmahdin"
    ],
    "correctAnswer": "Akut üriner zatansiyonlar genellikle asamptomatikte"
  },
  {
    "qNumber": "75",
    "question": "Sistoskopi andikasyonlarından olmayan hangisidir?",
    "options": [
      "Böbreğe perkusan nefrostomi konsulması amacryla",
      "Mesaneden histolojik ve stojik omek almak amacıyla",
      "Cremona kateter voya stand yorieştirmek amacıyla",
      "Makroskopa veya mikroskobik hematüride tam",
      "Ustoriner sithemi retrograd pyelografi le görüntülmek macryla"
    ],
    "correctAnswer": "Böbreğe perkusan nefrostomi konsulması amacryla"
  },
  {
    "qNumber": "76",
    "question": "Üretral kateterizasyon konusu ile ilgili aşağıdaki Ifadelerden hangisi yanjiatır?",
    "options": [
      "French (F) üretral kateteris uzunluğunu Rade eden bir ölçü birimide",
      "Mranenin uzun süreli katetezizasyonunda balonlu kateterier tercih edilmelidir.",
      "Uretral kateterizasyon sırasında kullanılacak olan suda erlyen steril İçerik tubitkanlar işlemi kolaylaştınt",
      "Üretral yoltan kateter takılamayan hastatara perkutan Mitostomi jakiması alternatif bir yoldur.",
      "Farklı büyüklükte french() lpülerine sahip üretral kalatorier mevcuttur"
    ],
    "correctAnswer": "French (F) üretral kateteris uzunluğunu Rade eden bir ölçü birimide"
  },
  {
    "qNumber": "77",
    "question": "Konjenital üriner sistem anomalileri ile ilgili doğru Ifade aşağıdaki hangisidir?",
    "options": [
      "Hipospadias olgutannda prepisyum defakli ve poniste eğrilik (kardij eşlik odoblik",
      "Ekstrofia vezikaliste mesane tabanı ve trigon poligmemiştir.",
      "Böbrek mairotanyonları üreteropelvik bileşke darlığı ile beraber görülmez",
      "Posterior üretral valv erkek ve kız çocuklarda görülen bir konjenital üretra anomallsidie.",
      "Konjenital üretropeivik darlıkta hidronefroz beklenen bir bulgu değildir"
    ],
    "correctAnswer": "Hipospadias olgutannda prepisyum defakli ve poniste eğrilik (kardij eşlik odoblik"
  },
  {
    "qNumber": "78",
    "question": "Hipospadias ile ilgili aşağıdaki ifadelerden hangisi vanlıstır?",
    "options": [
      "Perinusi hipospadias lle ambigius genitalya arasında İlişki yoktur",
      "Hipospadias olgularının büyük çoğunluğunu distal anterior) hipospadiaslar oluşturur",
      "Inmemiş testis ve inguinal hemi en sak eşik oden anomaller arasında yer alır",
      "Cerrahi onarım sırasında penë, prepisyal ve skrotal dilt serbest greffior kullanılmaktadır",
      "Perineal hipospadiasta interseks durumu araştırmalıdır."
    ],
    "correctAnswer": "Perinusi hipospadias lle ambigius genitalya arasında İlişki yoktur"
  },
  {
    "qNumber": "79",
    "question": "Inmemiş testis ile ügill aşağıdaki ifadelerden hangisi vaniatur2",
    "options": [
      "Retraksi test donglopest",
      "Inferite ve kanser gelişim riski mely eating eder,",
      "Inmemes festisier palpe edilebilen ve palpe edilemeyen şekilnon 2 ans gruba ayıblar.",
      "Tara ve sefamada esas yöntem fizik muayenede",
      "Ektopik instis bir inmemiş tantis türüdür"
    ],
    "correctAnswer": "Retraksi test donglopest"
  },
  {
    "qNumber": "80",
    "question": "Aşağıdakilerden hangist idrarın boşaltılmasıyla ilgili belirtilerden birisi değildir?",
    "options": [
      "Noktüri",
      "Zayıf idrar akimi",
      "Kesintil idrar akımı",
      "Terminal damlama",
      "Idrara geç başlayabilme"
    ],
    "correctAnswer": "Noktüri"
  },
  {
    "qNumber": "81",
    "question": "Alt üriner sistem disfonksiyonları ile ilgili doğru tanımlama hangisidir?",
    "options": [
      "Kadınlarda Vaskülartze plan sağlıklı Gretzal mukoza ve submukoza kontinansa katkı sağlar",
      "Normal mesane döngüsünün büyük kosmimi boşalten fazi oluşturur.",
      "Mesanenin depolama fazında baskım olarak parasempatik etki mevcuttur.",
      "Kronik kabızlık ve ağır egzersiz sikişma tipi inkontinans İçin birer nok faktörü olarak saralanamaz",
      "Inkontinans hastalarının değerlendirilmesinde Uroflowmetrenin tanısal değeri yoktur"
    ],
    "correctAnswer": "Kadınlarda Vaskülartze plan sağlıklı Gretzal mukoza ve submukoza kontinansa katkı sağlar"
  },
  {
    "qNumber": "82",
    "question": "Oriner sistem taş hastalığı de ilgili asadiki Ifadelerden hangisi yanlıştır?",
    "options": [
      "Saude tagtaondia aitta yatan hertiangi bir faktoryel kon yoktur",
      "Benign pecetat hiperplazial mesine girm atlyopatogenvezinde yor aur",
      "Tan takkleinden olan uttheonografi çocuklanta ve gebelerda ilk enganakir",
      "Magnezyum altint, Olfattar tag moleküllerdir.",
      "Sef ürk asil, toantin, dihidruker adenin radystuent taplar arasında yer almaktadır"
    ],
    "correctAnswer": "Saude tagtaondia aitta yatan hertiangi bir faktoryel kon yoktur"
  },
  {
    "qNumber": "83",
    "question": "Urater taşlarının tedavi saçeneklerinden olmayan hangieldii?",
    "options": [
      "Perkutan nefrolantorni",
      "Medikal Instavi verterek konservatif yaklaşım",
      "ESWL",
      "Ureteroronoskop ile endoskopik tay lodaviar",
      "Laparoskopik üreterolitotome"
    ],
    "correctAnswer": "Perkutan nefrolantorni"
  },
  {
    "qNumber": "84",
    "question": "Aşağıdakilerden hangisi hematüri ile ligill doğru bir tanımlamadır?",
    "options": [
      "Aksi kanıtlanmadıkça hematüriler Grimer sisters kaynaklı bir tümörün belirtisi olarak kabul edil",
      "Agnsız hematüri suklıkla patolojik bir durunta bagi değildir",
      "Ost Driner sistem tümörlerinde hematon belosion bir semptom değildir",
      "Yaşlı erkeklerdo hematürinin en sık sebebi hematolojik bozukluklardır",
      "Renal ven trombozunda hematon beklenen bir bulgu değildir"
    ],
    "correctAnswer": "Aksi kanıtlanmadıkça hematüriler Grimer sisters kaynaklı bir tümörün belirtisi olarak kabul edil"
  },
  {
    "qNumber": "85",
    "question": "Testis torslyonları içtı aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "antibiyotikette tedavi edili",
      "Ekstravaginal tonsilyon doğum öncesi veya doğum sonrası ik 30 günük dönemde görür",
      "lotmavaginal tarsiyon on ish 10-14 y armında gözlenir",
      "toynunda Phren bulguso hegalitie",
      "Teats tosiyonun da travmalar predispozan el Dyruayabiller."
    ],
    "correctAnswer": "antibiyotikette tedavi edili"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdakilerden hangist prostat kanserinde nüks ve metastaziarı tespit etmede duyarlılık ve özgüllüğü en yüksek yöntemdir?",
    "options": [
      "GPSMA PET",
      "Multiparametrik Prostat MR",
      "Tom vunut kemik smtigrafisi",
      "Begwayah Tomogni",
      "Tim wout MR"
    ],
    "correctAnswer": "GPSMA PET"
  },
  {
    "qNumber": "87",
    "question": "Prostat kanseri ile ilgili aşağıdakilerden hangisi dogrudur?",
    "options": [
      "Prostat karman tanımı için en önemli yöntemier pomwaka rektal mulyene ve senum PSA düzeyi dipümüdür",
      "Prostat kanserleri mkikla osteoktamik kemik metastazi vipertar",
      "Prottar kanserlerinin en sık semptomu ağrınız",
      "Promat kanserien için en önemä risk faktörü sigaradır.",
      "Orsioktomarin prostat kaneel tedavisinde yeri yoktur."
    ],
    "correctAnswer": "Prostat karman tanımı için en önemli yöntemier pomwaka rektal mulyene ve senum PSA düzeyi dipümüdür"
  },
  {
    "qNumber": "88",
    "question": "Mesane kanserlerinde, tüm evrelerde tedavinin birinci baaamağı aşağıdakilerden hangisidir?",
    "options": [
      "Tümörienn fransürerai yoldan mzelke edimesi",
      "Radikal sistektomi",
      "Pelvik radyoterapi",
      "Cieplatin bazir neo-adjuvan kombinasyon Kernoterapisi",
      "Uygun antibiyoterapi"
    ],
    "correctAnswer": "Tümörienn fransürerai yoldan mzelke edimesi"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdakilerden hangisi mesane tümörleri ile ligilli olarak doğru bir tanunlamadır.",
    "options": [
      "En sık görülen histopatolojik tipi ürotelyal kansinoma ve varyantlandic",
      "Shistosomisis hematobium enfeksiyonu mesane tomörü gelişimi için bir risk faktörü değildir",
      "En sık görülen primer semptomiar dizüri, pollakon ve urgencydir",
      "IVP mosane tümörlerinin tanında günümüzdo sik kullanılan görüntüleme yöntemlerinden bindir.",
      "Tarunal değertandimiedo sistoskopinin yeri yoktur"
    ],
    "correctAnswer": "En sık görülen histopatolojik tipi ürotelyal kansinoma ve varyantlandic"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerden hangisi böbrek tümörleri için doğrudur?",
    "options": [
      "Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanilir",
      "Böbrek tümörderinin cerrahi tedavisinde rutin olarak admnalektomi yapılır",
      "Tüm hastalara cerrahi öncesi iğno biyopsisi je tara konumalıdır",
      "Nefron Koruyucu cerrahinin günümüzde böbrek tümocionnin cerrahi tedavisinde yard yoktur",
      "Wilma tümörü benign karakterli kibelerdendir"
    ],
    "correctAnswer": "Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanilir"
  },
  {
    "qNumber": "91",
    "question": "Hangisi metastatik böbrak tümörlerinin tedavisinde kullanılan ajanlardan değildir?",
    "options": [
      "Docetaksel",
      "2",
      "INF alta",
      "Sunitinib",
      "Pazopwrit"
    ],
    "correctAnswer": "Docetaksel"
  },
  {
    "qNumber": "92",
    "question": "Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "AFP túm hastalanın %50-77inde yükselir, samloomda yükselmez",
      "hCG tüm hastaların %40-60'ında yükenmir nominonda yükselmez",
      "Serum yanlanma ömrü AFP 3-4 gün, 23 gündür",
      "hCG koryokarsinomlarda %70, LDH sadece seminomlarda yükselir",
      "Yolk sac tümörlinde sadece AFP yükselit"
    ],
    "correctAnswer": "AFP túm hastalanın %50-77inde yükselir, samloomda yükselmez"
  },
  {
    "qNumber": "93",
    "question": "Erkekte fertilite potansiyelini olumsuz yönde etkileyebilecek durumların dışında kalan seçeneği bulunuz!",
    "options": [
      "egzersiz",
      "sigara",
      "alkol",
      "obezite",
      "mmenily hostis öyküsü"
    ],
    "correctAnswer": "egzersiz"
  },
  {
    "qNumber": "94",
    "question": "Erkakta eraktii disfonkelyon varliginda yarden alnabilecek uzmantik daftan le ligill verflenter iginde yanlış ifade Içarani seçince!",
    "options": [
      "maddie Kullaninu roi diafonksiyon arasınca lek yoktur",
      "Bendokrinolojik patologjier disfonksiyon naderit olabilir",
      "patolojilerin erektil fonksiyonu yöкон etkileyemeyeceği iddia edilemez",
      "erektil diafonksiyon kayolojik patnak bulguie fabitle",
      "me disfonksiyonun nedeni palkiyatrik bozukluk التطحان"
    ],
    "correctAnswer": "maddie Kullaninu roi diafonksiyon arasınca lek yoktur"
  },
  {
    "qNumber": "95",
    "question": "Skrotum içinde yer alan kitlenin lotratesllkiller olduğu ortaya konulursa akta gelmesi gereken dürum nadir",
    "options": [
      "tentie simon",
      "inguinal herril",
      "varikosel",
      "hidrosel",
      "spermatik kord kinti"
    ],
    "correctAnswer": "tentie simon"
  },
  {
    "qNumber": "96",
    "question": "Pelvik ağı ile ilişkilendirilmiş çekirdek hastalık veya \"klinik problem başlıkları İçinde \"acil durumu tanımlayarak ilk tedavisini yapabilmell, gerektiğinde uzmana yönlendirebilmall\" düzeyine de sahip olan seçeneği bulunuz (UCEP-2020 kapsamında)!",
    "options": [
      "Uriner sistem taş hastalığı",
      "Uriner sistem mfeksiyontan",
      "pelvik enflamatovar hastalık",
      "promopatrüel sendrom",
      "pelvik ağı sendromu"
    ],
    "correctAnswer": "Uriner sistem taş hastalığı"
  },
  {
    "qNumber": "97",
    "question": "Histerosalpingografi endikasyonları için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Tuba uterinaların değerlendirilmesi",
      "Uterus myomlarının lokalizasyonu",
      "Vezikovajinal fistül değerlendirilmesi",
      "Pelvik taban defektlerinin değerlendirilmesi",
      "Adneksiyel torsiyon tanısı"
    ],
    "correctAnswer": "Tuba uterinaların değerlendirilmesi"
  },
  {
    "qNumber": "98",
    "question": "Ultrasonografide tubal halka görünümü aşağıdaki patolojilerin hangisinde izlenir?",
    "options": [
      "Ektopik gebelik",
      "Adneksiyel torsiyon",
      "Over kist rüptürü",
      "Endometrioma",
      "Adenomyozis"
    ],
    "correctAnswer": "Ektopik gebelik"
  },
  {
    "qNumber": "99",
    "question": "35 yaşında sağ memede ele gelen kitlesi ve annede meme kanseri öyküsü olan kadına tanısal amaçlı mamografi ve meme ultrasonu yapılmış olup mamografide sağ meme üst dış kadranda 3 cm boyutunda fokal asimetri, meme ultrasonunda da sağ meme yine üst dış kadranda ele gelen lokalizasyonda 25x21 mm boyutunda düzensiz şekil ve kontura sahip, hipoekoik görünümde cilde dik yerleşimli malignite İçin yüksek şüpheli solid kitle ve her iki memede dağınık yerleşimli multiple 1 cm'den küçük kistler görülmüştür. Raporda kategori 4C olarak değerlendirilen bu olgu için ilk yapılması gereken en doğru öneri hangisidir?",
    "options": [
      "Sağ memedeki kitleden tru-cut biyopsi",
      "Meme MRG ile ileri değerlendirme",
      "Metastaz taraması için sintigrafi ve akciğer grafisi",
      "PET-BT",
      "Meme muayenesi"
    ],
    "correctAnswer": "Sağ memedeki kitleden tru-cut biyopsi"
  },
  {
    "qNumber": "100",
    "question": "Direkt batın grafisinde, intestinal perforasyonda, hem bağırsak lümeni hem de bağırsak dışında hava olması nedeniyle bağırsak duvarının görülür hale gelmesine verilen İsim nedir?",
    "options": [
      "Rigler İşareti",
      "Falsiform ligament işareti",
      "Ters V işareti",
      "Futbol topu işareti",
      "Urakus işareti"
    ],
    "correctAnswer": "Rigler İşareti"
  }
];


// --- Şablonunuzdan Gelen Test Mantığı ---
// (Değişiklik yapılmadı, sadece 'questions' dizisi yukarıda güncellendi)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
