import type { Metadata } from "next";

export const SITE_CONFIG = {
  brandName: "TVKlar.de",
  tagline: "Unabhängiges IPTV- & Streaming-Portal Deutschland",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tvklar.de").replace(/\/$/, ""),
  locale: "de_DE",
  language: "de",
  country: "DE",
  editorialName: "TVKlar Redaktion Deutschland",
  updatedLabel: "Stand: Dezember 2026",
} as const;

export interface SeoPageConfig {
  pageNumber: number;
  slug: "/" | `/${string}/`;
  navLabel: string;
  breadcrumbLabel: string;
  category: "Grundlagen & Recht" | "Anbieter & Tarife" | "Geräte & Apps" | "Sport & Kabel-Wechsel";
  focusKeyword: string;
  monthlySearchVolume: number;
  keywordDifficulty: number | null;
  searchIntent: "commercial" | "transactional" | "informational";
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  h1: string;
  heroBadge: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  readingMinutes: number;
  relatedSlugs: Array<"/" | `/${string}/`>;
  faqs: Array<{ question: string; answer: string }>;
}

export const SEO_PAGES_15: SeoPageConfig[] = [
  {
    pageNumber: 1,
    slug: "/",
    navLabel: "IPTV Deutschland",
    breadcrumbLabel: "Startseite",
    category: "Anbieter & Tarife",
    focusKeyword: "iptv deutschland",
    monthlySearchVolume: 2900,
    keywordDifficulty: 11,
    searchIntent: "commercial",
    secondaryKeywords: ["iptv", "iptv vergleich", "fernsehen über internet", "internet fernsehen", "tv streaming deutschland"],
    title: "IPTV Deutschland 2026: Legale Anbieter & Kosten-Vergleich",
    metaDescription: "IPTV Deutschland 2026 im Vergleich: Legale Anbieter, 24-Monats-Kosten, Kabel-Alternativen, Geräteratgeber & § 97 UrhG Schutz.",
    h1: "IPTV Deutschland 2026: Unabhängiger Anbieter- & Streaming-Vergleich",
    heroBadge: "Marktüberblick 2026 · 100 % legale Anbieter",
    heroSummary: "Seit der Abschaffung des Nebenkostenprivilegs empfängt die Mehrheit deutscher Haushalte Fernsehen über das Internet. Vergleichen Sie Tarife, 24-Monats-Gesamtkosten, Latenzzeiten und kompatible Geräte transparent auf einen Blick.",
    heroImage: "/images/iptv-deutschland-hero-4k.jpg",
    heroImageAlt: "Modernes Wohnzimmer in Deutschland mit großem 4K Smart TV und klarer IPTV-Streaming-Oberfläche",
    readingMinutes: 8,
    relatedSlugs: ["/iptv-anbieter/", "/iptv-kaufen/", "/iptv-legal-illegal/", "/fernsehen-ohne-kabel/"],
    faqs: [
      {
        question: "Was ist der Unterschied zwischen klassischem IPTV und offenem TV-Streaming (OTT)?",
        answer: "Klassisches Telco-IPTV (z. B. Vodafone GigaTV über Festnetz) ist oft an einen konkreten Internetvertrag gebunden. Offenes IPTV bzw. OTT-Streaming wie waipu.tv, Zattoo, HD+ IP oder MagentaTV Flex funktioniert über jeden deutschen Internetanschluss per App auf Smart TV, Stick oder Box und ist meist monatlich kündbar.",
      },
      {
        question: "Wie viel kostet legales IPTV in Deutschland pro Monat?",
        answer: "Basis-Pakete wie Joyn Free oder Zattoo Free starten bei 0 Euro monatlich (werbefinanziert bzw. mit Zeitlimit). HD-Komplettpakete für private und öffentlich-rechtliche Sender liegen zwischen 6,99 Euro (HD+ IP, Zattoo Smart HD) und 14,99 Euro monatlich (waipu.tv Perfect Plus). Kombi-Tarife mit Netflix oder Disney+ wie MagentaTV SmartStream kosten rechnerisch rund 15 Euro pro Monat über 24 Monate.",
      },
      {
        question: "Worauf sollte man beim IPTV Vergleich 2026 besonders achten?",
        answer: "Entscheidend sind vier Faktoren: erstens echte 24-Monats-Gesamtkosten inklusive Preissprüngen nach Gratis-Monaten, zweitens ein deutsches Impressum (§ 5 DDG) als Nachweis für Sendelizenzen, drittens parallele Streams sowie EU-Urlaubsportabilität und viertens niedrige Live-Verzögerung bei Fußball und Sport.",
      },
      {
        question: "Brauche ich für Internet Fernsehen in Deutschland eine Mindestgeschwindigkeit?",
        answer: "Für einen stabilen Full-HD-Live-Stream genügen 10 Mbit/s pro Gerät, für 4K Ultra HD empfehlen sich 25 Mbit/s. Haushalte mit zwei parallelen 4K-Streams plus Homeoffice oder Downloads fahren mit einem 50- bis 100-Mbit/s-Anschluss per LAN oder 5-GHz-WLAN ohne Ruckler.",
      },
    ],
  },
  {
    pageNumber: 2,
    slug: "/iptv-anbieter/",
    navLabel: "IPTV Anbieter",
    breadcrumbLabel: "IPTV Anbieter",
    category: "Anbieter & Tarife",
    focusKeyword: "iptv anbieter",
    monthlySearchVolume: 9900,
    keywordDifficulty: 10,
    searchIntent: "commercial",
    secondaryKeywords: ["bester iptv anbieter", "bester iptv anbieter deutschland", "tv streaming anbieter", "fernsehen über internet anbieter", "iptv anbieter deutschland"],
    title: "IPTV Anbieter Vergleich 2026: Beste legale TV-Dienste",
    metaDescription: "Die besten legalen IPTV Anbieter in Deutschland 2026: waipu.tv, MagentaTV, Zattoo, HD+ IP, Sky Stream & Joyn mit Preisen und Sendern.",
    h1: "IPTV Anbieter in Deutschland im Vergleich (2026)",
    heroBadge: "9 lizenzierte Anbieter · Objektive Kriterien",
    heroSummary: "Ob maximale Sendervielfalt mit Pay-TV, günstiger Einstieg ohne Vertragsbindung oder niedrige Live-Latenz: Unsere Vergleichsmatrix zeigt Stärken, versteckte Zusatzkosten und Kündigungsfristen aller führenden TV-Streaming-Anbieter.",
    heroImage: "/images/iptv-anbieter-smart-tv-epg.jpg",
    heroImageAlt: "Wandmontierter OLED Smart TV mit übersichtlicher deutscher IPTV-Senderliste und EPG-Vorschau",
    readingMinutes: 10,
    relatedSlugs: ["/iptv-kaufen/", "/waipu-tv-erfahrungen/", "/magentatv-zattoo-vergleich/", "/iptv-test/"],
    faqs: [
      {
        question: "Welcher ist der beste IPTV-Anbieter in Deutschland?",
        answer: "Einen einzigen Sieger für jeden Haushalt gibt es nicht: waipu.tv Perfect Plus punktet mit über 300 Sendern inklusive 70+ Pay-TV-Kanälen und 4 parallelen Streams; MagentaTV SmartStream bietet den günstigsten Kombi-Preis mit Netflix, Disney+ und RTL+; Zattoo überzeugt mit sehr geringer Live-Verzögerung und 90 Tagen EU-Urlaubsnutzung; HD+ IP richtet sich mit 6,99 Euro/Monat an klassische Linear-TV-Zuschauer.",
      },
      {
        question: "Ist IPTV legal in Germany?",
        answer: "Ja, sofern der Anbieter über gültige deutsche bzw. europäische Verbreitungs- und Sendelizenzen verfügt. Offizielle Dienste wie Telekom MagentaTV, waipu.tv, Zattoo, HD+, Vodafone GigaTV, o2 TV, 1&1 HD TV, Joyn und Sky Stream sind zu 100 Prozent legal und in den offiziellen App-Stores gelistet.",
      },
      {
        question: "Welcher ist der beste deutsche IPTV-Anbieter ohne langen Vertrag?",
        answer: "Für volle monatliche Flexibilität ohne 24-Monats-Bindung eignen sich waipu.tv (monatlich kündbar), Zattoo Smart HD/Premium/Ultimate, MagentaTV Flex sowie HD+ IP. Damit vermeiden Sie langfristige Lock-ins bei Preisänderungen.",
      },
      {
        question: "Welche Anbieter von IPTV sind legal und woran erkennt man sie?",
        answer: "Legale deutsche Anbieter erkennen Sie an einem vollständigen deutschen/europäischen Impressum (§ 5 DDG), offiziellen Apps im Samsung Tizen Hub, LG Content Store, Amazon Appstore oder Apple App Store sowie regulären SEPA-, Kreditkarten- oder Klarna-Zahlungen.",
      },
    ],
  },
  {
    pageNumber: 3,
    slug: "/iptv-kaufen/",
    navLabel: "IPTV kaufen",
    breadcrumbLabel: "IPTV kaufen",
    category: "Anbieter & Tarife",
    focusKeyword: "iptv kaufen",
    monthlySearchVolume: 9900,
    keywordDifficulty: 6,
    searchIntent: "transactional",
    secondaryKeywords: ["iptv legal", "legales iptv deutschland", "iptv abo", "iptv kosten", "waipu tv start angebot", "internet fernsehen vergleich"],
    title: "IPTV kaufen in Deutschland 2026: Seriöse Tarife & Preise",
    metaDescription: "Legales IPTV kaufen ohne Abo-Falle: 24-Monats-Preise vergleichen, Preissprünge 2027 erkennen & Kündigungsrechte (§ 312k BGB) nutzen.",
    h1: "Legales IPTV kaufen: Tarife, 24-Monats-Kosten & Kauftipps",
    heroBadge: "Kaufführer 2026 · 24-Monats-Rechner & Verbraucherrechte",
    heroSummary: "Lockangebote mit „0 € für 6 Monate“ verschleiern oft den echten Preis über zwei Jahre. Wir rechnen monatliche Flex-Tarife gegen 24-Monats-Bundles auf und zeigen, woran Sie seriöse Angebote sofort erkennen.",
    heroImage: "/images/iptv-kaufen-laptop-vergleich.jpg",
    heroImageAlt: "Laptop im dunklen Arbeitszimmer beim Tarifvergleich für legales IPTV in Deutschland",
    readingMinutes: 9,
    relatedSlugs: ["/iptv-anbieter/", "/iptv-legal-illegal/", "/waipu-tv-erfahrungen/", "/iptv-test/"],
    faqs: [
      {
        question: "Was kostet ein legales IPTV Abo im Vergleich über 24 Monate?",
        answer: "Beispielrechnung: waipu.tv Perfect Plus kostet regulär 14,99 Euro/Monat ohne Laufzeit, also 359,76 Euro in 24 Monaten. MagentaTV SmartStream liegt dank sechs Freimonaten über 24 Monate ebenfalls bei rund 360 Euro gesamt, enthält aber zusätzlich RTL+ Premium, Netflix (Basis mit Werbung) und Disney+ (Standard mit Werbung).",
      },
      {
        question: "Warum sind anonyme „IPTV kaufen“ Jahresangebote für 50 Euro gefährlich?",
        answer: "Offshore-Portale ohne Impressum, die Zehntausende Sender inkl. Sky, DAZN und Netflix für 5 bis 10 Euro monatlich über Krypto oder PayPal-Freunde anbieten, besitzen keine Sendelizenzen. Käufern drohen neben plötzlichem Totalverlust des Zugangs zivilrechtliche Abmahnungen nach § 97 UrhG.",
      },
      {
        question: "Welche Rechte habe ich beim IPTV Abo kündigen nach deutschem Recht?",
        answer: "Nach § 312k BGB muss jeder Online-Anbieter in Deutschland einen klar beschrifteten „Verträge hier kündigen“-Button ohne Login-Hürden bereitstellen. Der BGH stärkte Verbraucherrechte 2026 zusätzlich bei Gutscheinverträgen (Az. III ZR 152/25) und unzulässigen Passwort-Barrieren.",
      },
      {
        question: "Lohnt sich beim IPTV kaufen ein Jahres- oder Monatsabo?",
        answer: "Wer ausschließlich Free-TV + Privatsender in HD schaut, spart mit dem waipu.tv Start Angebot oder HD+ IP (6,99 Euro). Wer ohnehin Netflix und Disney+ nutzt, fährt mit Telekom-24-Monats-Bundles günstiger. Für reine Sport- oder Serienfans spart monatliches Abo-Hopping bis zu 144 Euro pro Jahr.",
      },
    ],
  },
  {
    pageNumber: 4,
    slug: "/iptv-test/",
    navLabel: "IPTV Test",
    breadcrumbLabel: "IPTV Test",
    category: "Anbieter & Tarife",
    focusKeyword: "iptv test",
    monthlySearchVolume: 1900,
    keywordDifficulty: 0,
    searchIntent: "informational",
    secondaryKeywords: ["iptv kostenlos testen", "iptv erfahrungen", "iptv test 24h", "iptv deutschland erfahrungen", "iptv probemonat"],
    title: "IPTV Test & Erfahrungen 2026: Latenz & Gratis-Test",
    metaDescription: "IPTV Test 2026 in Deutschland: Live-Latenz beim Fußball, Umschaltzeiten, 5.1-Ton & seriöse Gratis-Probemonate im Praxischeck.",
    h1: "IPTV Test 2026: Anbieter im Praxischeck & kostenlos testen",
    heroBadge: "Technik-Praxischeck · Latenz, Bildqualität & Probemonate",
    heroSummary: "Nicht jeder Stream ist beim Live-Tor gleich schnell: Öffentliche Labortests zeigen bis zu 20 Sekunden Unterschied zwischen schnellen OTT-Diensten und zeitverzögerten Livestreams. Hier finden Sie messbare Testkriterien und echte Probemonate.",
    heroImage: "/images/iptv-test-live-kamera-latenz.jpg",
    heroImageAlt: "Professionelle Live-TV-Übertragungskamera im Stadion für geringe IPTV-Latenz",
    readingMinutes: 8,
    relatedSlugs: ["/iptv-anbieter/", "/iptv-kostenlos/", "/sport-streaming-bundesliga/", "/was-ist-iptv/"],
    faqs: [
      {
        question: "Warum jubelt der Nachbar beim Fußball oft 15 bis 30 Sekunden früher?",
        answer: "Jeder IPTV-Dienst komprimiert, segmentiert und buffert das Videosignal unterschiedlich stark. Während schnelle Anbieter wie Zattoo oder MagentaTV sehr nahe am Kabel-/Satellitensignal liegen, wurden bei werbefinanzierten Streams wie Joyn in unabhängigen CHIP-Messungen Verzögerungen von 28,19 bis 36,84 Sekunden gemessen.",
      },
      {
        question: "Welche IPTV Anbieter bieten 2026 einen seriösen Gratis-Test oder Probemonat?",
        answer: "Statt fragwürdiger „24h M3U Testlines“ bieten lizenzierte Anbieter echte Gratis-Monate oder dauerhaft kostenlose Basis-Stufen: waipu.tv (häufig 1 Monat kostenlos testen), Zattoo Free (dauerhaft 0 Euro + Testphasen für Premium/Ultimate), Joyn Free sowie 3 Gratismonate beim HD+ IP Stick.",
      },
      {
        question: "Bieten deutsche IPTV-Dienste natives 4K Ultra HD und 5.1 Surround-Ton?",
        answer: "Live-TV wird in Deutschland überwiegend in 1080p50 (Full HD bei 50 Bildern pro Sekunde) oder 720p50 gestreamt; ausgewählte Events wie Fußball-Turniere auf MagentaTV laufen in 4K/UHD. Dolby Digital 5.1 unterstützen MagentaTV, waipu.tv und Zattoo Ultimate auf ausgewählten Sendern und Inhalten.",
      },
      {
        question: "Wie teste ich meine eigene Internetleitung vor dem IPTV Abschluss?",
        answer: "Nutzen Sie die offizielle Breitbandmessung der Bundesnetzagentur unter Last (abends zwischen 19:30 und 22:00 Uhr), direkt auf dem Zielgerät über LAN oder 5-GHz-WLAN, um Paketverluste und reale Bandbreite zu prüfen.",
      },
    ],
  },
  {
    pageNumber: 5,
    slug: "/was-ist-iptv/",
    navLabel: "Was ist IPTV",
    breadcrumbLabel: "Was ist IPTV",
    category: "Grundlagen & Recht",
    focusKeyword: "was ist iptv",
    monthlySearchVolume: 2400,
    keywordDifficulty: 10,
    searchIntent: "informational",
    secondaryKeywords: ["iptv streaming", "internet fernsehen", "fernsehen über internet", "welche bandbreite für 4k streaming", "iptv in germany"],
    title: "Was ist IPTV? Funktion, Technik & Bandbreite erklärt",
    metaDescription: "Was ist IPTV einfach erklärt: Technik, Unterschied zu Kabel und Satellit sowie genaue Internet-Bandbreite für HD und 4K in Deutschland.",
    h1: "Was ist IPTV? Alles über Internet-Fernsehen in Deutschland",
    heroBadge: "Grundlagenwissen · Technik, Empfangswege & Bandbreite",
    heroSummary: "IPTV steht für Internet Protocol Television und beschreibt den Empfang von linearem Live-Fernsehen und Mediatheken über Ihre Datenleitung statt per Antenne, Satellit oder Coax-Kabel. Erfahren Sie, wie die Übertragung technisch abläuft.",
    heroImage: "/images/was-ist-iptv-live-fernsehen.jpg",
    heroImageAlt: "Smart TV in modernem Wohnzimmer empfängt Live-Fernsehen direkt über das Internetprotokoll",
    readingMinutes: 7,
    relatedSlugs: ["/fernsehen-ohne-kabel/", "/iptv-anbieter/", "/iptv-legal-illegal/", "/iptv-app-player/"],
    faqs: [
      {
        question: "Was brauche ich, um IPTV in Deutschland zu empfangen?",
        answer: "Sie benötigen lediglich drei Bausteine: einen Internetanschluss (mindestens 10 Mbit/s pro Full-HD-Stream), ein Abspielgerät (Smart TV ab ca. 2020/2021 oder HDMI Streaming-Stick/Box) und ein Konto bei einem lizenzierten Anbieter wie waipu.tv, Zattoo, MagentaTV oder HD+.",
      },
      {
        question: "Welche Bandbreite wird für 4K IPTV Streaming benötigt?",
        answer: "Für einen einzelnen Full-HD-Stream reichen 10 Mbit/s, für 4K Ultra HD sollten mindestens 25 Mbit/s stabil anliegen. Schauen mehrere Personen gleichzeitig in 4K oder laden Spiele herunter, sind 100 Mbit/s empfehlenswert. Mobil verbraucht TV-Streaming ca. 1 GB/Stunde (SD) bis 3,7 GB/Stunde (HD).",
      },
      {
        question: "Ist IPTV legal in Germany?",
        answer: "Ja, IPTV als Übertragungstechnik über das Internetprotokoll ist vollkommen legal. Entscheidend ist allein die Rechtmäßigkeit der Quelle: Lizenzierte Plattformen mit deutschem Impressum sind legal; nicht lizenzierte Raubkopie-Streams verstoßen gegen das Urheberrecht.",
      },
      {
        question: "Wie unterscheidet sich IPTV von DVB-T2 HD, Kabel und Satellit?",
        answer: "Bei Kabel und Satellit liegen Signale unidirektional an TV-Dosen an; bei DVB-T2 HD empfangen Sie terrestrisch über Antenne (ca. 40 Sender mit freenet-Kosten für Private). IPTV sendet Streams gezielt über Ihren Router, inklusive Timeshift, Cloud-Aufnahmen, Mediatheken und mobiler Nutzung ohne zusätzliche Wandverkabelung.",
      },
    ],
  },
  {
    pageNumber: 6,
    slug: "/iptv-legal-illegal/",
    navLabel: "Legal vs. Illegal",
    breadcrumbLabel: "IPTV Legal / Illegal",
    category: "Grundlagen & Recht",
    focusKeyword: "iptv illegal",
    monthlySearchVolume: 3600,
    keywordDifficulty: 0,
    searchIntent: "informational",
    secondaryKeywords: ["iptv strafe", "iptv legal", "ist iptv legal", "ist iptv legal in deutschland", "iptv illegal erwischt", "iptv razzia", "m3u iptv"],
    title: "IPTV illegal vs. legal: Strafen (§ 97 UrhG) & Schutz",
    metaDescription: "Illegales IPTV erkennen & Strafen vermeiden (§ 97 UrhG): Aktuelle Razzien 2025/2026, M3U-Risiken, EU-Portabilität & Selbsttest.",
    h1: "Illegales IPTV & Strafen (§ 97 UrhG): So erkennen Sie legale Anbieter",
    heroBadge: "Rechtsschutz & Sicherheit · § 97 UrhG, M3U & Europol 2025/2026",
    heroSummary: "Billige „All-Inclusive“-Streams über Telegram, anonyme Domains oder Xtream-Codes locken mit Sky, DAZN und Pay-TV für wenige Euro. Die Rechtslage in Deutschland ist eindeutig — inklusive Verfolgung von Zahlungsströmen.",
    heroImage: "/images/iptv-legal-sicherheits-wohnzimmer.jpg",
    heroImageAlt: "Ruhiges, geschütztes Wohnzimmer mit Smart TV auf geprüfter legaler Streaming-Infrastruktur",
    readingMinutes: 9,
    relatedSlugs: ["/iptv-anbieter/", "/iptv-kaufen/", "/iptv-app-player/", "/iptv-kostenlos/"],
    faqs: [
      {
        question: "Ist illegales IPTV in Deutschland strafbar?",
        answer: "Ja. Auch beim reinen Zuschauen entstehen im Arbeitsspeicher (RAM/Cache) temporäre Vervielfältigungen aus einer offensichtlich rechtswidrigen Quelle. Rechteinhaber können nach § 97 UrhG zivilrechtliche Unterlassungs- und Schadensersatzansprüche (häufig mehrere Hundert bis Tausende Euro) geltend machen; gewerblicher Verkauf steht zusätzlich unter Strafe (§ 106/108a UrhG).",
      },
      {
        question: "Wird illegales IPTV in Deutschland tatsächlich verfolgt?",
        answer: "Die Durchsetzung hat 2025 und 2026 spürbar zugenommen: Europol-koordinierte Maßnahmen durchsuchten nahezu 150 Objekte und entfernten über 27.000 illegale URLs; im Juni 2025 gab es Durchsuchungen in Bayern und Hamburg sowie im Februar 2026 eine internationale Eurojust-Operation gegen 31 Tatverdächtige inklusive Auswertung von Zahlungsdaten.",
      },
      {
        question: "Hilft ein VPN beim illegalen Streaming vor rechtlicher Verfolgung?",
        answer: "Ein VPN macht eine urheberrechtswidrige Nutzung nicht legal. Außerdem hinterlassen Zahlungen per Überweisung, PayPal, Kreditkarte oder registrierte Messenger-/E-Mail-Konten bei Ermittlungen gegen Serverbetreiber verwertbare Kundendatensätze.",
      },
      {
        question: "Darf ich deutsches IPTV legal im EU-Urlaub nutzen?",
        answer: "Ja! Über die EU-Portabilitätsverordnung lassen sich kostenpflichtige deutsche Abos wie Zattoo Premium/Ultimate, MagentaTV, RTL+ oder Dyn bei vorübergehenden Reisen innerhalb der EU (bei Zattoo bis zu 90 Tage auch in Norwegen/Island) legal ohne VPN streamen. Kostenlose Tarife sowie Nicht-EU-Länder (z. B. Schweiz, UK, Türkei, USA) sind ausgenommen.",
      },
    ],
  },
  {
    pageNumber: 7,
    slug: "/iptv-kostenlos/",
    navLabel: "IPTV kostenlos",
    breadcrumbLabel: "IPTV kostenlos",
    category: "Anbieter & Tarife",
    focusKeyword: "iptv kostenlos",
    monthlySearchVolume: 2400,
    keywordDifficulty: 0,
    searchIntent: "commercial",
    secondaryKeywords: ["kostenlos fernsehen über internet", "kostenlos fernsehen", "joyn kosten", "joyn kostenlos ohne anmeldung", "zdf mediathek livestream", "pluto tv senderliste deutschland"],
    title: "IPTV kostenlos 2026: Gratis Live-TV-Apps & FAST-TV",
    metaDescription: "IPTV kostenlos & legal 2026: Joyn Free, Zattoo Free, ARD/ZDF Mediathek, Pluto TV & Samsung TV Plus im Vergleich mit Limits.",
    h1: "IPTV kostenlos & legal: Die besten Gratis-TV-Streams in Deutschland",
    heroBadge: "0-Euro-Tarife · Mediatheken, AVoD & FAST Channels",
    heroSummary: "Wer vor allem ARD, ZDF, Dritte Programme, Nachrichten und kuratierte Themenkanäle schaut, zahlt in Deutschland keinen Cent für IPTV. Wir zeigen alle legalen Free-Dienste und erklären, ab wann sich ein Bezahlpaket lohnt.",
    heroImage: "/images/iptv-kostenlos-mediathek-fast.jpg",
    heroImageAlt: "Smart TV Oberfläche mit kostenlosen deutschen Mediatheken und werbefinanzierten FAST-Kanälen",
    readingMinutes: 8,
    relatedSlugs: ["/iptv-anbieter/", "/fernsehen-ohne-kabel/", "/iptv-samsung-smart-tv/", "/iptv-legal-illegal/"],
    faqs: [
      {
        question: "Welche legale IPTV App ist in Deutschland wirklich gratis?",
        answer: "Komplett kostenlos und legal sind ARD Mediathek, ZDF Mediathek, Joyn Free (ProSiebenSat.1, meist ohne Account im Browser nutzbar), Zattoo Free (mit Werbespots und 30-Stunden/Monat-Limit auf Smart TVs), Pluto TV, Samsung TV Plus (auf Samsung Geräten) und Rakuten TV Free.",
      },
      {
        question: "Sind kostenlose private HD-Sender (RTL, ProSieben) im Gratis-IPTV enthalten?",
        answer: "Private Sendergruppen der ProSiebenSat.1-Gruppe sind über Joyn Free in SD gratis verfügbar. Sender der RTL-Gruppe verlangen für durchgängige HD-Live-Streams meist ein bezahltes Paket wie RTL+ Premium, waipu.tv, Zattoo, MagentaTV oder HD+ IP ab 6,99 Euro/Monat.",
      },
      {
        question: "Wo finde ich legale kostenlose IPTV M3U-Listen für Deutschland?",
        answer: "Öffentlich-rechtliche Sender (ARD, ZDF, Arte, 3sat, Landesprogramme) stellen offizielle Multicast-/HLS-Streams über ihre Mediatheken sowie Open-Source-Listen wie Kodi-MediathekView bereit. Vorsicht bei fremden „Free World IPTV“ M3U-Links: Sobald dort Pay-TV enthalten ist, liegt Urheberrechtsverletzung vor.",
      },
      {
        question: "Was bedeuten FAST Channels bei Pluto TV, Zattoo und waipu.tv?",
        answer: "FAST steht für Free Ad-Supported Streaming Television — also kostenlose, linear durchlaufende Themenkanäle für Serien, Dokus, Filme oder Sport-Highlights, finanziert durch Werbeunterbrechungen wie im klassischen Privatfernsehen.",
      },
    ],
  },
  {
    pageNumber: 8,
    slug: "/fernsehen-ohne-kabel/",
    navLabel: "Ohne Kabel",
    breadcrumbLabel: "Fernsehen ohne Kabel",
    category: "Sport & Kabel-Wechsel",
    focusKeyword: "fernsehen ohne kabel",
    monthlySearchVolume: 1000,
    keywordDifficulty: 0,
    searchIntent: "informational",
    secondaryKeywords: ["kabelfernsehen alternative", "nebenkostenprivileg", "fernsehen ohne kabelanschluss", "vodafone kabel tv kündigen", "fernsehen ohne satellitenschüssel", "fernsehen im schlafzimmer ohne anschluss"],
    title: "Fernsehen ohne Kabel 2026: Beste Kabel-TV Alternativen",
    metaDescription: "Fernsehen ohne Kabel nach dem Nebenkostenprivileg-Aus: Beste WLAN-Alternativen, Zweitfernseher ohne Dose & Schutz vor Haustür-Tricks.",
    h1: "Fernsehen ohne Kabelanschluss: Nebenkostenprivileg & beste Alternativen",
    heroBadge: "Kabel-Wechselguide · Nach dem Nebenkostenprivileg",
    heroSummary: "Über 12 Millionen Miethaushalte durften seit dem Aus des Nebenkostenprivilegs neu entscheiden. Internet-Fernsehen per WLAN spart teure Kabel-Einzelverträge ein und versorgt problemlos Schlafzimmer, Kinderzimmer oder Zweitfernseher.",
    heroImage: "/images/fernsehen-ohne-kabel-wohnzimmer.jpg",
    heroImageAlt: "Berliner Altbau-Wohnzimmer mit modernem Wandfernseher ohne sichtbare Koax-Kabelverkabelung",
    readingMinutes: 8,
    relatedSlugs: ["/iptv-anbieter/", "/iptv-kostenlos/", "/waipu-tv-erfahrungen/", "/iptv-fire-tv-stick/"],
    faqs: [
      {
        question: "Was ist der beste Ersatz für teures Kabelfernsehen 2026?",
        answer: "Für Nutzer, die gewohntes Live-TV inkl. HD-Privatsender schätzen, sind HD+ IP (6,99 Euro/Monat) oder Zattoo Smart HD bzw. waipu.tv Start/Perfect Plus meist deutlich günstiger und flexibler als klassische Kabel-Einzelverträge mit Receiver-Miete.",
      },
      {
        question: "Wie kann ich ohne Kabelanschluss im Schlafzimmer oder Gästezimmer fernsehen?",
        answer: "Schließen Sie einen günstigen HDMI-Streaming-Stick (z. B. Fire TV Stick, waipu.tv Stick, HD+ IP TV-Stick oder Google TV) am HDMI-Port des Zweitfernsehers an. Der Stick bezieht das TV-Signal drahtlos über Ihr heimisches WLAN — komplett ohne Antennen- oder Koax-Dose.",
      },
      {
        question: "Muss ich einen Kabel-Einzelvertrag über einen Haustür-„Medienberater“ abschließen?",
        answer: "Nein! Die Verbraucherzentrale warnt weiterhin ausdrücklich vor aggressiven Haustürbesuchen angeblicher Medienberater. Mieter haben freie Wahl zwischen Internet-IPTV, DVB-T2 HD, eigenem Satellit (sofern erlaubt) oder einem regulär geprüften Kabelvertrag.",
      },
      {
        question: "Wie kündige ich einen alten Vodafone oder PYUR Kabel-TV-Vertrag?",
        answer: "Prüfen Sie in Ihrem Kundenportal oder per Online-Kündigungsbutton (§ 312k BGB) die vertragliche Restlaufzeit. Bei Verträgen, die nach einer Erstlaufzeit weiterliefen, gilt nach TKG in Deutschland meist eine einmonatige Kündigungsfrist.",
      },
    ],
  },
  {
    pageNumber: 9,
    slug: "/waipu-tv-erfahrungen/",
    navLabel: "waipu.tv Test",
    breadcrumbLabel: "waipu.tv Erfahrungen",
    category: "Anbieter & Tarife",
    focusKeyword: "waipu tv erfahrungen",
    monthlySearchVolume: 2900,
    keywordDifficulty: 0,
    searchIntent: "informational",
    secondaryKeywords: ["waipu tv angebote", "waipu tv stick", "waipu tv kosten", "waipu tv start angebot", "waipu.tv perfect plus kosten", "waipu tv im ausland schauen"],
    title: "waipu.tv Erfahrungen 2026: Test, Kosten & Stick im Check",
    metaDescription: "waipu.tv Erfahrungen 2026: Start, Comfort & Perfect Plus Preise, 4K Stick & Box, Pay-TV, Mobil-Option und Vergleich zu MagentaTV.",
    h1: "waipu.tv Erfahrungen 2026: Tarife, 4K Stick & echte Kosten",
    heroBadge: "Anbieter-Deep-Dive · Über 2 Mio. zahlende Haushalte",
    heroSummary: "Mit über 2 Millionen zahlenden Abonnenten ist waipu.tv Deutschlands größter unabhängiger Open-IPTV-Dienst. Unser Test beleuchtet echte Preise, Paket-Fallstricke bei Mobil- & EU-Nutzung sowie den praktischen Nutzen des 4K Sticks.",
    heroImage: "/images/waipu-tv-erfahrungen-heimkino.jpg",
    heroImageAlt: "Zuschauer jubelt im Wohnzimmer auf dem Sofa während ein Live-Fußballspiel auf waipu.tv läuft",
    readingMinutes: 9,
    relatedSlugs: ["/magentatv-zattoo-vergleich/", "/iptv-anbieter/", "/iptv-kaufen/", "/iptv-android-tv-box/"],
    faqs: [
      {
        question: "Welche Nachteile hat waipu.tv in der Praxis?",
        answer: "Zwei typische Stolpersteine aus unseren Erfahrungen: Erstens kostet die mobile Nutzung von RTL- und ProSiebenSat.1-Sendern unterwegs (außerhalb des heimischen WLAN bzw. im EU-Ausland) in vielen Tarifen eine kostenpflichtige Mobil-Option. Zweitens steigen Aktions-Bundles mit Netflix, Disney+ oder HBO Max nach 12 Monaten spürbar auf den regulären Paketpreis an.",
      },
      {
        question: "Was ist besser: MagentaTV oder waipu.tv?",
        answer: "waipu.tv punktet bei monatlicher Flexibilität, riesiger Pay-TV-Senderzahl (70+ Pay-TV-Kanäle im Perfect Plus Paket) und 4 parallelen Streams im Heim-WLAN. MagentaTV gewinnt oft beim 24-Monats-Kombi-Preis inkl. RTL+ Premium, Netflix & Disney+ sowie exklusiven Turnier-Rechten (WM 2026/2030).",
      },
      {
        question: "Lohnt sich der waipu.tv 4K Stick oder die waipu.tv Box?",
        answer: "Gerade für Kabel-Umsteiger und ältere Nutzer lohnt sich die Hardware, weil die Fernbedienung klassische Zifferntasten (1–9), direkte TV-Programm-Tasten und schnelles Umschalten ohne App-Verschachtelung mitbringt.",
      },
      {
        question: "Für wen eignet sich welches waipu.tv Paket (Start, Comfort, Perfect Plus)?",
        answer: "Start & Comfort decken Basis-HD für Einzelhaushalte ab; Perfect Plus richtet sich an Familien und Vielseher (300+ Sender, über 70 Pay-TV-Kanäle, 100/150h Aufnahmespeicher und bis zu 4 gleichzeitige Streams).",
      },
    ],
  },
  {
    pageNumber: 10,
    slug: "/magentatv-zattoo-vergleich/",
    navLabel: "MagentaTV vs Zattoo",
    breadcrumbLabel: "MagentaTV & Zattoo",
    category: "Anbieter & Tarife",
    focusKeyword: "magenta tv ohne telekom",
    monthlySearchVolume: 1600,
    keywordDifficulty: null,
    searchIntent: "commercial",
    secondaryKeywords: ["magenta tv kosten", "magenta tv angebote", "magenta tv test", "zattoo erfahrungen", "zattoo kosten", "waipu.tv vs zattoo", "hd plus"],
    title: "MagentaTV ohne Telekom vs. Zattoo & HD+ 2026",
    metaDescription: "MagentaTV ohne Telekom Internet vs. Zattoo & HD+ IP: Flex-Tarife, SmartStream Bundle, EU-Reisen, Latenz & Preise im Vergleich.",
    h1: "MagentaTV ohne Telekom, Zattoo & HD+ IP im direkten Vergleich",
    heroBadge: "Kopf-an-Kopf Vergleich · Telekom Flex, Zattoo & HD+ Stream",
    heroSummary: "MagentaTV lässt sich längst unabhängig vom eigenen DSL- oder Glasfaser-Anbieter buchen. Wie schlägt sich die Telekom-Plattform als Flex- oder SmartStream-Tarif gegen Zattoo Ultimate und den Preisbrecher HD+ IP?",
    heroImage: "/images/magentatv-zattoo-vergleich-sport.jpg",
    heroImageAlt: "Smart TV Oberfläche beim Vergleich von Live-Sport und linearem Fernsehen über MagentaTV und Zattoo",
    readingMinutes: 9,
    relatedSlugs: ["/waipu-tv-erfahrungen/", "/iptv-anbieter/", "/iptv-test/", "/iptv-kaufen/"],
    faqs: [
      {
        question: "Was kostet MagentaTV ohne Telekom Vertrag?",
        answer: "Als eigenständiges Streaming-Produkt ohne Festnetzanschluss gibt es MagentaTV Flex (ca. 10 Euro monatlich, monatlich kündbar — allerdings ohne enthaltenes RTL+ Premium) sowie 24-Monats-Tarife wie Smart oder SmartStream mit 6 Gratismonaten und gebündelten SVoD-Diensten.",
      },
      {
        question: "Kann ich MagentaTV mit einem anderen Internetanbieter (Vodafone, o2, 1&1) nutzen?",
        answer: "Ja, die OTT-Tarife von MagentaTV funktionieren an jedem beliebigen deutschen Internetanschluss unabhängig vom DSL-, Kabel- oder Glasfaser-Provider über App, Webbrowser, Fire TV, Apple TV oder die MagentaTV One Box.",
      },
      {
        question: "Wo schlägt Zattoo die Konkurrenz bei MagentaTV und waipu.tv?",
        answer: "Zattoo führt mit einer sehr kurzen Verzögerung bei Live-Sport, übersichtlichem 250+-Sender-Setup, dauerhaft kostenlosem Free-Einstieg und vor allem 90 Tagen legaler EU-Reiseportabilität pro Trip bei Premium und Ultimate (einschließlich Norwegen und Island). Dafür sind Cloud-Aufnahmen erst ab Ultimate (13,99 Euro) inklusive und es gibt maximal 2 parallele Streams auf RTL-Kanälen.",
      },
      {
        question: "Wann ist HD+ IP (6,99 €) die bessere Alternative?",
        answer: "Wenn Sie auf 100+ beliebte private und öffentliche HD-Sender setzen, direkt auf einem neueren Samsung- oder Panasonic-Smart-TV (ab 2021) oder dem HD+ TV-Stick schauen möchten und weder Cloud-DVR noch Netflix-Bundles brauchen.",
      },
    ],
  },
  {
    pageNumber: 11,
    slug: "/iptv-app-player/",
    navLabel: "IPTV Apps & Player",
    breadcrumbLabel: "IPTV Apps & Player",
    category: "Geräte & Apps",
    focusKeyword: "iptv smarters pro",
    monthlySearchVolume: 22200,
    keywordDifficulty: 0,
    searchIntent: "transactional",
    secondaryKeywords: ["iptv app", "iptv player", "tivimate", "ibo player", "m3u playlist", "iptv apps", "set iptv"],
    title: "IPTV Smarters Pro & TiviMate 2026: Beste IPTV Apps",
    metaDescription: "IPTV Smarters Pro, TiviMate, IBO Player & offizielle TV-Apps 2026: Wie Player funktionieren, legale M3U-Listen & Sicherheitscheck.",
    h1: "Beste IPTV Apps & Player 2026: Smarters Pro, TiviMate & Sicherheit",
    heroBadge: "App & Player Ratgeber · Offizielle Plattform-Apps vs. Player",
    heroSummary: "Suchbegriffe wie IPTV Smarters Pro, TiviMate oder IBO Player gehören zu den meistgesuchten IPTV-Themen in Deutschland. Wichtig: Ein Player ist nur eine leere Software-Hülle — entscheidend sind Herkunft und Lizenz der Streams.",
    heroImage: "/images/iptv-app-player-tablet.jpg",
    heroImageAlt: "Tablet auf dunkler Oberfläche mit moderner Live-TV- und IPTV-Player-App in Blau und Cyan",
    readingMinutes: 8,
    relatedSlugs: ["/iptv-legal-illegal/", "/iptv-samsung-smart-tv/", "/iptv-android-tv-box/", "/iptv-kostenlos/"],
    faqs: [
      {
        question: "Wie gut und sicher ist IPTV Smarters Pro?",
        answer: "IPTV Smarters Pro ist eine technisch ausgereifte neutrale Player-App für eigene M3U-Playlists oder Xtream-Daten. Die App selbst enthält keinerlei TV-Sender. Achten Sie darauf, die Software ausschließlich aus geprüften App-Stores statt von anonymen APK-Drittseiten zu laden.",
      },
      {
        question: "Ist die Nutzung von TiviMate, IBO Player oder SET IPTV in Deutschland legal?",
        answer: "Ja, reine Media-Player-Apps ohne vorinstallierte Kanäle sind als Werkzeuge vollkommen legal (z. B. für lokale Heimnetzwerk-Streams Ihrer Fritz!Box Cable oder öffentlich-rechtliche Open-Source-Listen). Illegal wird es erst, wenn Sie bezahlte oder kostenlose Raubkopie-Playlisten darin einbinden.",
      },
      {
        question: "Warum brauchen waipu.tv, Zattoo oder MagentaTV keinen externen M3U-Player?",
        answer: "Lizenzierte deutsche Streaming-Anbieter liefern ihre eigenen geschützten nativen Apps mit automatischem EPG, Cloud-Aufnahme, Restart-Funktion und DRM-Rechteverwaltung — Sie müssen weder MAC-Adressen aktivieren noch M3U-URLs von Hand kopieren.",
      },
      {
        question: "Wie aktiviere ich legale Öffentlich-Rechtliche per M3U in einem Player?",
        answer: "Wenn Sie für das Heimnetzwerk etwa einen DVB-C-Router (AVM FRITZ!Box Cable) nutzen oder offizielle Mediathek-Feeds bündeln möchten, erzeugen Sie in der Router-Oberfläche eine legale lokale M3U-Senderliste und öffnen diese direkt in TiviMate oder VLC.",
      },
    ],
  },
  {
    pageNumber: 12,
    slug: "/iptv-fire-tv-stick/",
    navLabel: "Fire TV Stick",
    breadcrumbLabel: "IPTV Fire TV Stick",
    category: "Geräte & Apps",
    focusKeyword: "iptv fire tv stick",
    monthlySearchVolume: 1000,
    keywordDifficulty: 0,
    searchIntent: "transactional",
    secondaryKeywords: ["fire tv stick iptv", "iptv stick", "iptv für fire tv stick", "fire tv stick", "waipu tv auf fire tv stick installieren", "fire tv stick update"],
    title: "IPTV Fire TV Stick 2026: Einrichtung & Vega-OS-Check",
    metaDescription: "IPTV auf dem Fire TV Stick einrichten 2026: Offizielle TV-Apps installieren, Fire OS 8 vs. Vega OS (kein Sideloading) & Stick-Tipp.",
    h1: "IPTV auf dem Fire TV Stick einrichten: Schritt-für-Schritt (2026)",
    heroBadge: "Amazon Fire TV 2026 · Vega OS Update & offizielle App-Installation",
    heroSummary: "Mit dem Fire TV Stick wird fast jeder ältere Fernseher sofort IPTV-fähig. 2026 gilt es jedoch genau hinzuschauen: Auf neuen Modellen mit Amazons eigenem Vega OS lassen sich keine externen APK-Dateien mehr per Sideloading installieren.",
    heroImage: "/images/iptv-fire-tv-stick-mobil-app.jpg",
    heroImageAlt: "Mobile Live-TV-Steuerung und App-Übersicht ergänzend zum Amazon Fire TV Stick am Fernseher",
    readingMinutes: 8,
    relatedSlugs: ["/iptv-android-tv-box/", "/iptv-app-player/", "/waipu-tv-erfahrungen/", "/fernsehen-ohne-kabel/"],
    faqs: [
      {
        question: "Was ändert sich 2026 durch Amazon Vega OS beim Fire TV Stick?",
        answer: "Neuere Amazon-Sticks wie der Fire TV Stick 4K Select und der Fire TV Stick HD (2026) setzen statt Android-basiertem Fire OS auf das neue Linux-basierte Vega OS. Darauf funktionieren ausschließlich Apps aus dem offiziellen Amazon Appstore — Android-APK-Sideloading (z. B. manuelle TiviMate-APKs) wird blockiert.",
      },
      {
        question: "Wie installiere ich waipu.tv, Zattoo oder MagentaTV auf dem Fire TV Stick?",
        answer: "Öffnen Sie die Lupe (Suchen) auf dem Fire TV Startbildschirm, geben Sie „waipu.tv“, „Zattoo“, „MagentaTV“, „HD+“ oder „Joyn“ ein, wählen Sie die offizielle App aus dem Amazon Appstore, klicken Sie auf „Herunterladen“ und melden Sie sich anschließend bequem per QR-Code am Smartphone an.",
      },
      {
        question: "Welcher Amazon Fire TV Stick eignet sich 2026 am besten für IPTV?",
        answer: "Der Fire TV Stick 4K Max (2. Gen, Wi-Fi 6E) mit Fire OS 8 bietet reichlich Speicher, zügige Umschaltzeiten und breite App-Unterstützung. Wer klassische Zifferntasten für ältere Zuschauer sucht, sollte dagegen eher zum waipu.tv 4K Stick oder HD+ IP Stick greifen.",
      },
      {
        question: "Muss ich für legales IPTV „Apps aus unbekannten Quellen“ aktivieren?",
        answer: "Nein! Alle lizenzierten deutschen IPTV- und Sport-Anbieter stehen regulär im offiziellen Amazon Appstore bereit. Finger weg von YouTube-Tutorials, die über „Downloader“ fremde APK-Codes für Gratis-Sky-Streams einspielen — hier drohen Schadsoftware und rechtliche Risiken.",
      },
    ],
  },
  {
    pageNumber: 13,
    slug: "/iptv-samsung-smart-tv/",
    navLabel: "Smart TV / Samsung",
    breadcrumbLabel: "Smart IPTV & Samsung TV",
    category: "Geräte & Apps",
    focusKeyword: "smart iptv",
    monthlySearchVolume: 14800,
    keywordDifficulty: 0,
    searchIntent: "transactional",
    secondaryKeywords: ["iptv samsung tv", "samsung tv plus", "lg tv", "zattoo app samsung smart tv", "smart tv 55 zoll"],
    title: "Smart IPTV Samsung & LG 2026: Offizielle TV-Apps",
    metaDescription: "Smart IPTV auf Samsung Tizen & LG webOS einrichten: Lösungen bei App-Problemen, vorinstallierte TV-Apps & Tipps für ältere Geräte.",
    h1: "Smart IPTV & Live-TV Apps auf Samsung Tizen und LG webOS einrichten",
    heroBadge: "Samsung Tizen & LG webOS · Smart IPTV Alternativen 2026",
    heroSummary: "Rund 70 Prozent der deutschen TV-Haushalte besitzen bereits einen vernetzten Smart TV. Doch viele stolpern über fehlende Apps auf älteren Geräten oder suchen nach der klassischen Smart IPTV (SIPTV) App im Samsung- und LG-Store.",
    heroImage: "/images/iptv-anbieter-smart-tv-epg.jpg",
    heroImageAlt: "Ultradünner Samsung Smart TV im modernen Wohnzimmer mit nativer IPTV-Programmoberfläche",
    readingMinutes: 8,
    relatedSlugs: ["/iptv-app-player/", "/iptv-android-tv-box/", "/iptv-anbieter/", "/iptv-legal-illegal/"],
    faqs: [
      {
        question: "Warum funktioniert die klassische Smart IPTV (SIPTV) App nicht mehr überall?",
        answer: "Smart IPTV wurde aus manchen App-Store-Versionen (zeitweise auf Samsung Tizen, auf bestimmten webOS-Generationen eingeschränkt) entfernt bzw. erfordert einmalige MAC-Aktivierungen und eigene legal erzeugte M3U-Playlists. Für deutsches Fernsehen ist die Installation nativer Store-Apps wie Zattoo, waipu.tv, HD+ IP oder MagentaTV deutlich stabiler.",
      },
      {
        question: "Ist Smart IPTV in Deutschland legal?",
        answer: "Die reine App „Smart IPTV“ ist ein leerer Player und legal, solange ausschließlich eigene autorisierte oder öffentlich-rechtliche M3U-Listen abgespielt werden. Mit gekauften Billig-Pay-TV-Listen aus Telegram oder Offshore-Shops wird die Nutzung rechtswidrig.",
      },
      {
        question: "Auf welchen Samsung und Panasonic TVs läuft die native HD+ TV-App ohne Box?",
        answer: "Laut Herstellerangaben unterstützt die integrierte HD+ IP TV-App aktuelle Samsung- und Panasonic-Smart-TVs ab Modelljahr 2021 direkt ohne zusätzlichen Receiver — inklusive klassischer Senderliste.",
      },
      {
        question: "Was tun, wenn mein alter Samsung oder LG Fernseher keine modernen TV-Apps mehr anzeigt?",
        answer: "Ältere Smart-TVs verlieren nach wenigen Jahren App-Updates. Stecken Sie einfach einen modernen Streaming-Stick (Google TV Streamer, waipu.tv Stick oder Fire TV Stick) in einen freien HDMI-Anschluss — schon laufen alle 2026er Apps flüssig weiter.",
      },
    ],
  },
  {
    pageNumber: 14,
    slug: "/iptv-android-tv-box/",
    navLabel: "IPTV Box / Android",
    breadcrumbLabel: "IPTV Box & Android TV",
    category: "Geräte & Apps",
    focusKeyword: "iptv box",
    monthlySearchVolume: 1300,
    keywordDifficulty: 5,
    searchIntent: "transactional",
    secondaryKeywords: ["iptv player android", "iptv android tv", "google tv streamer", "magenta tv one", "waipu tv box", "sky stream box test", "alten fernseher internetfähig machen"],
    title: "Beste IPTV Box & Android TV 2026: Google, Waipu, Magenta",
    metaDescription: "IPTV Box & Android TV 2026 im Vergleich: MagentaTV One 2. Gen, waipu.tv Box, Google TV Streamer, HD+ Stick & legale TV-Player.",
    h1: "IPTV Box & Android TV Guide 2026: Streaming-Boxen & Apps im Test",
    heroBadge: "Hardware & Android TV · Set-Top-Boxen, Sticks & Fernbedienungen",
    heroSummary: "Nicht jede Streaming-Lösung passt in jedes Wohnzimmer: Während Streaming-Sticks hinter dem TV verschwinden, punkten echte IPTV-Boxen mit Ethernet-LAN-Buchsen, kräftigen Prozessoren und vollwertigen Ziffern-Fernbedienungen.",
    heroImage: "/images/iptv-box-fernbedienung-hardware.jpg",
    heroImageAlt: "Schwarze Premium IPTV Set-Top-Box aus gebürstetem Aluminium mit HDMI, LAN-Anschluss und Fernbedienung",
    readingMinutes: 9,
    relatedSlugs: ["/iptv-fire-tv-stick/", "/iptv-app-player/", "/waipu-tv-erfahrungen/", "/fernsehen-ohne-kabel/"],
    faqs: [
      {
        question: "Welche IPTV Box mit Zifferntasten eignet sich für klassische TV-Zuschauer?",
        answer: "Die MagentaTV One (2. Generation, von Stiftung Warentest mit 1,6 bewertet), die waipu.tv Box sowie der HD+ IP TV-Stick (ca. 69 Euro inkl. 3 Testmonaten) bieten echte 10er-Zifferntasten (1–9), schnellen Direktstart ins Live-TV und komfortable EPG-Tasten.",
      },
      {
        question: "Was bringt der Google TV Streamer gegenüber einem günstigen Stick?",
        answer: "Der Google TV Streamer ersetzt ältere Chromecasts mit vollwertiger Benutzeroberfläche, eigenem Ethernet-Port für ruckelfreies 4K-IPTV, Matter-Smart-Home-Hub und Zugriff auf sämtliche offiziellen deutschen TV-Apps und Android TV Player im Google Play Store.",
      },
      {
        question: "Welche IPTV Player App unter Android TV und Google TV taugt wirklich etwas?",
        answer: "Für offizielle Anbieter empfehlen wir stets die Hersteller-Apps (MagentaTV, Zattoo, waipu.tv). Für legale lokale M3U-Streams (z. B. vom Heim-Kabel-Tuner) gelten TiviMate, Kodi oder VLC im offiziellen Play Store als besonders stabil.",
      },
      {
        question: "Kann ich jeden alten Fernseher mit HDMI-Buchse internetfähig machen?",
        answer: "Ja. Solange Ihr Fernseher mindestens einen freien HDMI-Eingang besitzt, übernimmt jede aktuelle Android-TV-Box, Apple TV 4K oder ein Streaming-Stick das komplette Smart-TV-System — eine Neuanschaffung des Fernsehers ist unnötig.",
      },
    ],
  },
  {
    pageNumber: 15,
    slug: "/sport-streaming-bundesliga/",
    navLabel: "Bundesliga & Sport",
    breadcrumbLabel: "Bundesliga Streaming",
    category: "Sport & Kabel-Wechsel",
    focusKeyword: "bundesliga streaming",
    monthlySearchVolume: 4400,
    keywordDifficulty: null,
    searchIntent: "commercial",
    secondaryKeywords: ["dazn angebot", "wow tv angebote", "dyn sport", "magentasport", "wow live sport angebot", "dazn super sports kosten", "dfb pokal live streamen"],
    title: "Bundesliga Streaming 2026/27: DAZN, WOW & Dyn im Check",
    metaDescription: "Bundesliga Streaming & Live-Sport 2026/27: Wer zeigt Bundesliga, Champions League, DFB-Pokal, 3. Liga & Handball? Alle Rechte & Preise.",
    h1: "Bundesliga & Live-Sport Streaming 2026/27: Anbieter, Rechte & Preise",
    heroBadge: "Live-Sport Rechte-Matrix · DAZN, WOW, Prime, Dyn & MagentaSport",
    heroSummary: "Kein Marktsegment ist in Deutschland so stark zersplittert wie Live-Sport. Wer Bundesliga, Champions League, DFB-Pokal, 3. Liga, Handball und Basketball legal kombinieren will, spart mit gezieltem Rights-Stacking oft Hunderte Euro.",
    heroImage: "/images/bundesliga-streaming-stadion.jpg",
    heroImageAlt: "Ausverkauftes deutsches Fußballstadion unter Flutlicht bei einem Abendspiel der Bundesliga",
    readingMinutes: 10,
    relatedSlugs: ["/iptv-test/", "/iptv-anbieter/", "/magentatv-zattoo-vergleich/", "/iptv-legal-illegal/"],
    faqs: [
      {
        question: "Wer überträgt die Fußball-Bundesliga im Streaming 2026/27?",
        answer: "Die Live-Übertragungsrechte verteilen sich weiterhin primär auf Sky / WOW Live-Sport sowie DAZN (inklusive jeweiliger Konferenz- und Einzelspiel-Pakete je nach Spieltagsslot); vereinzelte Highlights und Free-TV-Spiele laufen bei ARD, ZDF, Sat.1 und RTL.",
      },
      {
        question: "Wie viel kostet das komplette Fußball-Paket aus Bundesliga & Champions League?",
        answer: "Reguläre Monatsabos von DAZN Unlimited plus WOW Live-Sport und Amazon Prime Video summieren sich ohne Rabatte schnell auf rund 70 bis 80 Euro pro Monat. Mit 12-Monats-Aktionen oder Telekom-/waipu.tv-Kombi-Bundles sinkt der Monatspreis deutlich — prüfen Sie vor Vertragsabschluss genau, welche Einzelwettbewerbe Sie wirklich brauchen.",
      },
      {
        question: "Was zeigen Dyn Sport und MagentaSport zusätzlich zum Fußball?",
        answer: "Dyn bündelt Handball-Bundesliga (HBL), Basketball-Bundesliga (BBL), Volleyball, Tischtennis und Hockey (inkl. günstigerer Einzel-Sport-Tarife ab 14,50 Euro/Monat). MagentaSport überträgt alle Spiele der 3. Liga, die PENNY DEL im Eishockey sowie internationale Basketball-Turniere.",
      },
      {
        question: "Worauf sollte man bei Sport-Streaming über IPTV besonders achten?",
        answer: "Neben den Rechten zählt beim Live-Sport vor allem eine niedrige Bildverzögerung (unter 15 Sekunden) sowie echtes 50fps-Streaming (50 Bilder pro Sekunde), damit schnelle Bälle und Torraumszenen am Fernseher ohne Ruckeln dargestellt werden.",
      },
    ],
  },
];

export const SEO_PAGE_MAP = new Map<string, SeoPageConfig>(
  SEO_PAGES_15.map((p) => [p.slug, p])
);

export function getSeoPage(slug: string): SeoPageConfig {
  const normalized = slug === "/" ? "/" : `/${slug.replace(/^\/+|\/+$/g, "")}/`;
  const found = SEO_PAGE_MAP.get(normalized);
  if (!found) {
    throw new Error(`Unbekannte SEO-Seite: ${slug}`);
  }
  return found;
}

export function canonicalUrlForSlug(slug: "/" | `/${string}/` | string): string {
  if (slug === "/" || slug === "") {
    return `${SITE_CONFIG.siteUrl}/`;
  }
  const clean = `/${slug.replace(/^\/+|\/+$/g, "")}/`;
  return `${SITE_CONFIG.siteUrl}${clean}`;
}

export function ogImageForHero(heroImage: string): string {
  const fileName = heroImage.replace(/^\/images\//, "");
  return `${SITE_CONFIG.siteUrl}/og/${fileName}`;
}

export function buildPageMetadata(page: SeoPageConfig): Metadata {
  const url = canonicalUrlForSlug(page.slug);
  const ogImage = ogImageForHero(page.heroImage);

  return {
    title: page.title,
    description: page.metaDescription,
    keywords: [page.focusKeyword, ...page.secondaryKeywords],
    alternates: {
      canonical: url,
      languages: {
        "de-DE": url,
        "x-default": url,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: page.slug === "/" ? "website" : "article",
      locale: "de_DE",
      url,
      siteName: SITE_CONFIG.brandName,
      title: page.title,
      description: page.metaDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: page.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
      images: [ogImage],
    },
  };
}
