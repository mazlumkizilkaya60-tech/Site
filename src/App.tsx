import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

/* ------------------------------------------------------------------
   İŞLETME BİLGİLERİ - Buradaki değerleri kendi bilgilerinizle değiştirin
------------------------------------------------------------------- */
const BUSINESS = {
  name: "Fırat Tech",
  phoneDisplay: "0555 000 00 00",
  phoneTel: "+905550000000",
  whatsapp: "905550000000", // Başında ülke kodu, + olmadan
  email: "info@firattech.com",
  address: "Örnek Mah. Teknoloji Cad. No: 12/A, Merkez / İstanbul",
  hours: [
    { day: "Pazartesi - Cumartesi", time: "09:30 - 19:00" },
    { day: "Pazar", time: "Kapalı" },
  ],
};

const waLink = (text: string) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------
   VERİLER
------------------------------------------------------------------- */
const NAV_LINKS = [
  { href: "#hizmetler", label: "Teknik Servis" },
  { href: "#yazilim", label: "Yazılım" },
  { href: "#ikinci-el", label: "İkinci El" },
  { href: "#aksesuar", label: "Aksesuar" },
  { href: "#sat", label: "Telefonunu Sat" },
  { href: "#iletisim", label: "İletişim" },
];

const REPAIR_SERVICES = [
  { icon: "screen", title: "Ekran Değişimi", desc: "Kırık, çizik veya dokunmatik sorunlu ekranlar orijinale yakın kalitede değiştirilir." },
  { icon: "battery", title: "Batarya Değişimi", desc: "Hızlı boşalan veya şişen bataryalar, telefonunuza uygun kalitede yenilenir." },
  { icon: "plug", title: "Şarj Soketi Tamiri", desc: "Şarj olmama, gevşek kablo bağlantısı gibi sorunlar kısa sürede giderilir." },
  { icon: "drop", title: "Su Hasarı Onarımı", desc: "Kart seviyesinde temizlik ve kontrol ile sıvı hasarlı cihazlar yeniden çalışır." },
  { icon: "camera", title: "Kamera & Hoparlör", desc: "Bulanık görüntü, ses kısılması veya mikrofon problemleri için hızlı çözüm." },
  { icon: "chip", title: "Anakart Onarımı", desc: "Açılmama, şarj almama gibi ileri seviye arıza tespiti ve lehim işlemleri." },
];

const SOFTWARE_SERVICES = [
  { title: "Format & Temiz Kurulum", desc: "Cihazınızı sıfırlayıp performansını ilk günkü hızına döndürüyoruz." },
  { title: "Yazılım Güncelleme", desc: "Sistem ve uygulama güncellemelerini güvenle tamamlıyoruz." },
  { title: "Virüs & Zararlı Temizliği", desc: "Reklam yazılımları ve istenmeyen uygulamaları tespit edip kaldırıyoruz." },
  { title: "Veri Yedekleme & Aktarım", desc: "Fotoğraf, rehber ve mesajlarınızı yeni cihaza güvenle taşıyoruz." },
  { title: "Performans Optimizasyonu", desc: "Yavaşlayan telefonları hızlandırmak için sistem ayarlarını optimize ediyoruz." },
  { title: "Kilit & Hesap Destek", desc: "Yazılımsal kilit sorunlarında cihazınıza uygun yöntemle destek sağlıyoruz." },
];

const USED_PHONES = [
  { brand: "Apple", model: "iPhone 13", storage: "128 GB", condition: "Çok İyi", battery: "%91", price: "Fiyat için bizi arayın", tag: "Kutulu" },
  { brand: "Samsung", model: "Galaxy S23", storage: "256 GB", condition: "Mükemmel", battery: "%95", price: "Fiyat için bizi arayın", tag: "Yeni Gibi" },
  { brand: "Apple", model: "iPhone 12", storage: "64 GB", condition: "İyi", battery: "%88", price: "Fiyat için bizi arayın", tag: "Ekonomik" },
  { brand: "Xiaomi", model: "Redmi Note 13", storage: "128 GB", condition: "Çok İyi", battery: "%93", price: "Fiyat için bizi arayın", tag: "Garantili" },
  { brand: "Samsung", model: "Galaxy A54", storage: "128 GB", condition: "İyi", battery: "%89", price: "Fiyat için bizi arayın", tag: "Ekonomik" },
  { brand: "Apple", model: "iPhone 15 Pro", storage: "256 GB", condition: "Mükemmel", battery: "%97", price: "Fiyat için bizi arayın", tag: "Premium" },
];

const ACCESSORIES = [
  { icon: "case", title: "Telefon Kılıfları", count: "Silikon, şeffaf, kartlıklı ve sert kılıflar" },
  { icon: "glass", title: "Cam Koruyucular", count: "9H temperli, tam kaplama ve privacy seçenekleri" },
  { icon: "bolt", title: "Şarj Aletleri", count: "Hızlı şarj adaptörleri ve güçlü kablolar" },
  { icon: "headphones", title: "Kulaklık & Bluetooth", count: "Kablolu, kablosuz ve TWS modeller" },
  { icon: "powerbank", title: "Powerbank", count: "Taşınabilir yüksek kapasiteli şarj üniteleri" },
  { icon: "cable", title: "Kablo & Adaptör", count: "Type-C, Lightning, USB-A ve dönüştürücüler" },
];

const TRUST_ITEMS = [
  { title: "Garantili İşçilik", desc: "Yapılan tüm işlemlerde yazılı garanti veriyoruz." },
  { title: "Orijinal & Kaliteli Parça", desc: "Her parçanın kaynağını ve kalitesini sizinle paylaşıyoruz." },
  { title: "Ücretsiz Ön Teşhis", desc: "Cihazınızı bekletmeden sorunun ne olduğunu söylüyoruz." },
  { title: "Şeffaf Fiyat", desc: "Onayınız olmadan hiçbir işleme başlamıyor, gizli ücret almıyoruz." },
];

const STEPS = [
  { n: "01", title: "Formu Doldurun", desc: "Telefonunuzun marka, model ve durum bilgilerini girin." },
  { n: "02", title: "Değerlendirme", desc: "Uzman ekibimiz WhatsApp üzerinden size fiyat teklifi sunar." },
  { n: "03", title: "Hızlı İşlem", desc: "Anlaşırsak aynı gün güvenli şekilde ödeme ve teslim yapılır." },
];

/* ------------------------------------------------------------------
   İKONLAR (harici kütüphane gerektirmeyen basit SVG'ler)
------------------------------------------------------------------- */
const ICON_PATHS: Record<string, ReactNode> = {
  phone: <><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M11 18h2" /></>,
  screen: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  battery: <><rect x="2" y="7" width="17" height="10" rx="2" /><path d="M22 11v2" /><path d="M6 10v4M10 10v4" /></>,
  plug: <><path d="M9 2v5M15 2v5" /><path d="M6 7h12v4a6 6 0 0 1-12 0z" /><path d="M12 17v5" /></>,
  drop: <><path d="M12 2.5s6 6.2 6 11a6 6 0 0 1-12 0c0-4.8 6-11 6-11z" /></>,
  camera: <><path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><circle cx="12" cy="13" r="3.5" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  code: <><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></>,
  case: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 6h4" /></>,
  glass: <><rect x="5" y="2" width="14" height="20" rx="2.5" /><path d="M8 6l4-2" /></>,
  bolt: <><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></>,
  headphones: <><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><rect x="3" y="14" width="4" height="7" rx="1.5" /><rect x="17" y="14" width="4" height="7" rx="1.5" /></>,
  powerbank: <><rect x="5" y="6" width="12" height="16" rx="2" /><path d="M9 2h4M11 10l-2 3h3l-2 3" /></>,
  cable: <><path d="M4 4h6v6H4zM14 14h6v6h-6z" /><path d="M10 7h4a3 3 0 0 1 3 3v4" /></>,
  recycle: <><path d="M7 19l-3-5 3-5M17 5l3 5-3 5M4 14h5M15 10h5M9 19h6" /></>,
  shield: <><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" /><path d="M9 12l2 2 4-4" /></>,
  tag: <><path d="M3 12V3h9l9 9-9 9z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
  handshake: <><path d="M3 12l4-4 4 2 3-2 7 6" /><path d="M7 16l2 2a2 2 0 0 0 3 0l1-1" /></>,
  wrench: <><path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 2-2" /><path d="M3 21l7-7" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="M6 6l12 12M18 6L6 18" /></>,
  whatsapp: <><path d="M3 21l1.6-4.6A9 9 0 1 1 8 19.5z" /><path d="M9 10c0 2.5 2.5 5 5 5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" /></>,
  phoneCall: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  check: <><path d="M5 12l5 5 9-10" /></>,
  star: <><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></>,
  sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></>,
};

function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name] ?? ICON_PATHS.phone}
    </svg>
  );
}

/* ------------------------------------------------------------------
   ALT BİLEŞENLER
------------------------------------------------------------------- */
function SectionHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {desc && <p className="mt-4 text-slate-400">{desc}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0b1020]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-lg shadow-cyan-500/25">
            <Icon name="phone" className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Fırat<span className="text-cyan-400">Tech</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLink("Merhaba, Fırat Tech hakkında bilgi almak istiyorum.")}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 sm:inline-flex"
          >
            <Icon name="whatsapp" className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-slate-200 hover:bg-white/5 xl:hidden"
            aria-label="Menüyü aç/kapat"
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/5 bg-[#0b1020]/95 px-5 py-4 xl:hidden">
          <div className="grid gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const stats = [
    { value: "5+", label: "Yıllık Deneyim" },
    { value: "2.500+", label: "Tamamlanan Onarım" },
    { value: "%98", label: "Müşteri Memnuniyeti" },
  ];
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Arka plan efektleri */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute top-40 -right-40 h-[400px] w-[400px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Bugün açık · Hızlı teslim
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl">
            Telefonunuz için <br />
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              güvenilir çözüm
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            Teknik servis, yazılım desteği, aksesuar ve ikinci el telefon alım-satımında
            <span className="text-slate-200"> {BUSINESS.name}</span> ile şeffaf fiyat, garantili işçilik ve hızlı hizmet.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={waLink("Merhaba, teknik servis için randevu/fiyat almak istiyorum.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-xl shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:shadow-cyan-500/40"
            >
              Hemen Fiyat Al
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a
              href="#hizmetler"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Hizmetleri Gör
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-white sm:text-3xl">{s.value}</div>
                <div className="mt-1 text-xs text-slate-400 sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Görsel kart kompozisyonu */}
        <div className="relative mx-auto hidden h-[480px] w-full max-w-md lg:block">
          <div className="animate-float-slow absolute inset-x-10 top-0 h-[420px] rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-slate-800/80 to-slate-900/90 p-4 shadow-2xl shadow-cyan-900/30">
            <div className="flex h-full flex-col rounded-[2rem] bg-[#0f172a] p-6">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>09:41</span>
                <span>100%</span>
              </div>
              <div className="mt-8 text-sm text-slate-400">Servis Durumu</div>
              <div className="mt-2 text-2xl font-bold text-white">Ekran Değişimi</div>
              <div className="mt-6 space-y-4">
                {[
                  { t: "Teşhis tamamlandı", done: true },
                  { t: "Orijinal parça hazır", done: true },
                  { t: "Montaj & test", done: false },
                ].map((step) => (
                  <div key={step.t} className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        step.done ? "bg-emerald-500/20 text-emerald-400" : "bg-cyan-500/20 text-cyan-300"
                      }`}
                    >
                      <Icon name={step.done ? "check" : "wrench"} className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-slate-200">{step.t}</span>
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20 p-4">
                <div className="text-xs text-slate-400">Tahmini süre</div>
                <div className="font-semibold text-white">Aynı gün teslim</div>
              </div>
            </div>
          </div>

          <div className="animate-float-slow absolute -left-2 bottom-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-xl backdrop-blur" style={{ animationDelay: "1.5s" }}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
              <Icon name="shield" className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-semibold text-white">Garantili İşçilik</div>
              <div className="text-xs text-slate-400">Yazılı garanti belgesi</div>
            </div>
          </div>

          <div className="animate-float-slow absolute -right-2 top-16 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-xl backdrop-blur" style={{ animationDelay: "3s" }}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <Icon name="star" className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-semibold text-white">4.9 / 5 Puan</div>
              <div className="text-xs text-slate-400">Müşteri yorumları</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Repair() {
  return (
    <section id="hizmetler" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Teknik Servis"
          title="Her arızaya profesyonel çözüm"
          desc="Ekrandan bataryaya, şarjdan anakarta kadar tüm telefon onarımlarını uzman teknisyenlerimizle yapıyoruz."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REPAIR_SERVICES.map((s) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl transition group-hover:bg-cyan-500/20" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 text-cyan-300 ring-1 ring-cyan-400/20">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 text-lg font-semibold text-white">{s.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Software() {
  return (
    <section id="yazilim" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/30 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <span className="inline-block rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300">
            Yazılım Hizmetleri
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Telefonunuz yazılımsal olarak da bizde
          </h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            Yavaşlayan, virüslenen ya da yeni cihazına veri taşımak isteyen müşterilerimiz için
            güvenli ve hızlı yazılım çözümleri sunuyoruz. İşlem öncesinde verilerinizi koruma altına alırız.
          </p>
          <a
            href={waLink("Merhaba, yazılım hizmeti hakkında bilgi almak istiyorum.")}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-violet-300 transition hover:text-violet-200"
          >
            Yazılım desteği al
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {SOFTWARE_SERVICES.map((s) => (
            <div key={s.title} className="flex gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur transition hover:border-violet-400/30">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                <Icon name="code" className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-semibold text-white">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UsedMarket() {
  const [filter, setFilter] = useState<"Tümü" | "Apple" | "Samsung" | "Xiaomi">("Tümü");
  const filters = ["Tümü", "Apple", "Samsung", "Xiaomi"] as const;
  const list = filter === "Tümü" ? USED_PHONES : USED_PHONES.filter((p) => p.brand === filter);

  return (
    <section id="ikinci-el" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="İkinci El Telefon"
          title="Test edilmiş, güvenilir ikinci el telefonlar"
          desc="Her cihaz 40+ noktalı kontrolden geçer. Pil sağlığı, ekran ve kamera testleri yapılmış olarak sunulur."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                filter === f
                  ? "bg-white text-slate-900 shadow-lg"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <div key={p.model} className="group overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] transition hover:-translate-y-1 hover:border-cyan-400/30">
              <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.15),transparent_70%)]" />
                <Icon name="phone" className="relative h-20 w-20 text-slate-500 transition group-hover:scale-110 group-hover:text-cyan-300" />
                <span className="absolute left-4 top-4 rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-300 ring-1 ring-cyan-400/30">
                  {p.tag}
                </span>
              </div>
              <div className="p-6">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-500">{p.brand}</div>
                <h3 className="mt-1 text-xl font-semibold text-white">{p.model}</h3>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-lg bg-white/5 p-2">
                    <div className="font-semibold text-slate-200">{p.storage}</div>
                    <div className="text-slate-500">Depolama</div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-2">
                    <div className="font-semibold text-slate-200">{p.condition}</div>
                    <div className="text-slate-500">Durum</div>
                  </div>
                  <div className="rounded-lg bg-white/5 p-2">
                    <div className="font-semibold text-emerald-400">{p.battery}</div>
                    <div className="text-slate-500">Pil</div>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-400">{p.price}</span>
                  <a
                    href={waLink(`Merhaba, ${p.brand} ${p.model} ${p.storage} (${p.condition}) hakkında bilgi almak istiyorum.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500 hover:text-white"
                  >
                    Sor
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          * Gösterilen cihazlar örnektir. Güncel stok ve fiyatlar için WhatsApp üzerinden bize ulaşın.
        </p>
      </div>
    </section>
  );
}

function Accessories() {
  return (
    <section id="aksesuar" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Aksesuar"
          title="Telefonunuza yakışan aksesuarlar"
          desc="Orijinale yakın kalite ve uygun fiyatlarla kılıftan şarj aletine, kulaklıktan powerbank'e kadar her ihtiyaç burada."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACCESSORIES.map((a) => (
            <a
              key={a.title}
              href={waLink(`Merhaba, ${a.title} hakkında bilgi almak istiyorum.`)}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/30 hover:bg-white/[0.06]"
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-cyan-300 ring-1 ring-blue-400/20 transition group-hover:scale-105">
                <Icon name={a.icon} className="h-7 w-7" />
              </span>
              <div className="flex-1">
                <h3 className="font-semibold text-white">{a.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{a.count}</p>
              </div>
              <Icon name="arrow" className="h-5 w-5 text-slate-600 transition group-hover:translate-x-1 group-hover:text-cyan-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function SellForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    brand: "",
    model: "",
    storage: "",
    condition: "Çok İyi",
    expected: "",
    note: "",
  });

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      "Merhaba, telefonumu satmak / takas etmek istiyorum.",
      "",
      `Ad Soyad: ${form.name}`,
      `Telefon: ${form.phone}`,
      `Marka: ${form.brand}`,
      `Model: ${form.model}`,
      `Depolama: ${form.storage}`,
      `Durum: ${form.condition}`,
      `Beklenen Fiyat: ${form.expected || "-"}`,
      `Not: ${form.note || "-"}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20";

  return (
    <section id="sat" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Telefonunu Sat / Takas Et"
          title="Eski telefonunuzun değerini öğrenin"
          desc="Formu doldurun, uzman ekibimiz WhatsApp üzerinden hızlıca size teklif sunsun."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {STEPS.map((s) => (
                <div key={s.n} className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="text-3xl font-black text-cyan-400/40">{s.n}</span>
                  <div>
                    <h3 className="font-semibold text-white">{s.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-gradient-to-br from-cyan-500/15 to-blue-600/10 p-6 ring-1 ring-cyan-400/20">
              <div className="flex items-center gap-3">
                <Icon name="recycle" className="h-6 w-6 text-cyan-300" />
                <h3 className="font-semibold text-white">Takas imkanı</h3>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                Eski telefonunuzu bırakıp yenisini alabilirsiniz. Farkı birlikte hesaplıyoruz.
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="grid gap-4 rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur sm:grid-cols-2 sm:p-8 lg:col-span-3"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Ad Soyad</label>
              <input required value={form.name} onChange={update("name")} placeholder="Adınız Soyadınız" className={inputCls} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Telefon</label>
              <input required type="tel" value={form.phone} onChange={update("phone")} placeholder="05xx xxx xx xx" className={inputCls} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Marka</label>
              <input required value={form.brand} onChange={update("brand")} placeholder="Örn: Apple, Samsung" className={inputCls} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Model</label>
              <input required value={form.model} onChange={update("model")} placeholder="Örn: iPhone 13 Pro" className={inputCls} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Depolama</label>
              <select value={form.storage} onChange={update("storage")} className={inputCls}>
                <option value="">Seçiniz</option>
                <option>64 GB</option>
                <option>128 GB</option>
                <option>256 GB</option>
                <option>512 GB</option>
                <option>1 TB</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Cihaz Durumu</label>
              <select value={form.condition} onChange={update("condition")} className={inputCls}>
                <option>Mükemmel</option>
                <option>Çok İyi</option>
                <option>İyi</option>
                <option>Hasarlı / Arızalı</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">Beklediğiniz Fiyat (opsiyonel)</label>
              <input value={form.expected} onChange={update("expected")} placeholder="Örn: 25.000 TL" className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">Ek Not</label>
              <textarea rows={3} value={form.note} onChange={update("note")} placeholder="Kutu, fatura, pil durumu, takas isteği vb." className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-4 font-semibold text-white shadow-xl shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:shadow-emerald-500/35"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                WhatsApp ile Teklif Al
              </button>
              <p className="mt-3 text-center text-xs text-slate-500">
                Bilgileriniz yalnızca teklif hazırlamak için kullanılır.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Neden Fırat Tech?
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Güven, kalite ve şeffaflık
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              Müşterilerimizin telefonlarına değer veriyor, her işlemi açıkça anlatıyor ve sonrasında da yanınızda olmaya devam ediyoruz.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {TRUST_ITEMS.map((t) => (
              <div key={t.title} className="rounded-2xl bg-slate-900/60 p-5 ring-1 ring-white/5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-300">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-white">{t.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="iletisim" className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader eyebrow="İletişim" title="Bize ulaşın" desc="Sorularınız için telefon, WhatsApp veya e-posta ile her zaman yanınızdayız." />
        <div className="grid gap-6 md:grid-cols-3">
          <a href={`tel:${BUSINESS.phoneTel}`} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/30">
            <Icon name="phoneCall" className="h-7 w-7 text-cyan-300" />
            <h3 className="mt-4 font-semibold text-white">Telefon</h3>
            <p className="mt-1 text-slate-400 group-hover:text-slate-200">{BUSINESS.phoneDisplay}</p>
          </a>
          <a href={`mailto:${BUSINESS.email}`} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/30">
            <Icon name="mail" className="h-7 w-7 text-cyan-300" />
            <h3 className="mt-4 font-semibold text-white">E-posta</h3>
            <p className="mt-1 break-all text-slate-400 group-hover:text-slate-200">{BUSINESS.email}</p>
          </a>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <Icon name="clock" className="h-7 w-7 text-cyan-300" />
            <h3 className="mt-4 font-semibold text-white">Çalışma Saatleri</h3>
            <ul className="mt-2 space-y-1 text-sm text-slate-400">
              {BUSINESS.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-slate-200">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:col-span-3 md:flex md:items-center md:justify-between md:gap-8">
            <div className="flex items-start gap-4">
              <Icon name="pin" className="mt-1 h-7 w-7 shrink-0 text-cyan-300" />
              <div>
                <h3 className="font-semibold text-white">Mağaza Adresi</h3>
                <p className="mt-1 text-slate-400">{BUSINESS.address}</p>
              </div>
            </div>
            <a
              href={waLink("Merhaba, randevu almak istiyorum.")}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-400 md:mt-0"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              WhatsApp'tan Yaz
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
            <Icon name="phone" className="h-4 w-4" />
          </span>
          <span className="font-bold text-white">
            Fırat<span className="text-cyan-400">Tech</span>
          </span>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} {BUSINESS.name}. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Merhaba, bilgi almak istiyorum.")}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp ile yaz"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40 transition hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40" />
      <Icon name="whatsapp" className="relative h-7 w-7" />
    </a>
  );
}

/* ------------------------------------------------------------------
   ANA SAYFA
------------------------------------------------------------------- */
export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0b1020] text-slate-200">
      <Header />
      <main>
        <Hero />
        <Repair />
        <Software />
        <UsedMarket />
        <Accessories />
        <SellForm />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
