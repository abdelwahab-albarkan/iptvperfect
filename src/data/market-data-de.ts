export interface GermanProvider {
  id: string;
  name: string;
  category: "OTT" | "Telco" | "Free";
  tagline: string;
  monthlyPriceLabel: string;
  monthlyPriceNumeric: number;
  twoYearTotalEur: number;
  contractFlex: "Monatlich kündbar" | "24 Monate" | "Dauerhaft kostenlos";
  channelsTotal: string;
  hdAndPayTv: string;
  parallelStreams: string;
  recordingHours: string;
  euPortability: string;
  latencyNote: string;
  bestFor: string;
  highlightBadge?: string;
  pros: string[];
  cons: string[];
  deepLink: `/${string}/`;
}

export const GERMAN_PROVIDERS: GermanProvider[] = [
  {
    id: "waipu-perfect-plus",
    name: "waipu.tv Perfect Plus",
    category: "OTT",
    tagline: "Marktführer im offenen Live-TV-Streaming (> 2 Mio. Abos)",
    monthlyPriceLabel: "14,99 € / Monat",
    monthlyPriceNumeric: 14.99,
    twoYearTotalEur: 359.76,
    contractFlex: "Monatlich kündbar",
    channelsTotal: "300+ Sender",
    hdAndPayTv: "70+ Pay-TV-Sender & HD",
    parallelStreams: "4 Streams (Heim-WLAN)",
    recordingHours: "150 Std. Cloud-Speicher",
    euPortability: "Mobil-/EU-Option oft Aufpreis für RTL/ProSiebenSat.1",
    latencyNote: "Schnelles Zapping, geringe Verzögerung",
    bestFor: "Familien & Pay-TV-Fans ohne Vertragsbindung",
    highlightBadge: "Meiste Pay-TV-Sender",
    pros: [
      "Über 300 Sender inkl. >70 Pay-TV-Kanälen im Paket",
      "Monatlich kündbar oder flexibel mit Netflix / Disney+ / WOW kombinierbar",
      "4 parallele Streams auf Smart TV, waipu.tv 4K Stick, Box & Fire TV",
    ],
    cons: [
      "Mobil- & EU-Nutzung privater Sendergruppen kostet oft extra",
      "Aktions-Bundles steigen nach 12 Monaten auf Listenpreis",
    ],
    deepLink: "/waipu-tv-erfahrungen/",
  },
  {
    id: "magentatv-smartstream",
    name: "MagentaTV SmartStream (24M)",
    category: "Telco",
    tagline: "Komplett-Bundle mit Netflix, Disney+ & RTL+ Premium",
    monthlyPriceLabel: "0 € (6 Mon.), dann 20,00 €*",
    monthlyPriceNumeric: 15.0,
    twoYearTotalEur: 360.0,
    contractFlex: "24 Monate",
    channelsTotal: "180+ HD-Sender",
    hdAndPayTv: "Inkl. RTL+ Premium, Netflix & Disney+ (Werbung)",
    parallelStreams: "3 Streams parallel",
    recordingHours: "100 Std. Cloud-Speicher",
    euPortability: "EU-weit nutzbar (Portabilitätsverordnung)",
    latencyNote: "Niedrige Live-Latenz (Top-Werte bei Turnieren)",
    bestFor: "Sparfüchse mit Bedarf an Netflix + Disney+ + RTL+",
    highlightBadge: "Bester 24M-Bundle-Preis",
    pros: [
      "Anbieterunabhängig buchbar (funktioniert über Vodafone, o2, 1&1, Glasfaser)",
      "6 Freimonate ergeben ca. 360 € Gesamtpreis in 24 Monaten inkl. 3 SVoD-Diensten",
      "Exklusive FIFA-WM- & Turnier-Übertragungen inklusive",
    ],
    cons: [
      "24 Monate Mindestlaufzeit beim Aktionspreis",
      "Enthaltene Netflix/Disney+-Stufen sind werbefinanzierte Basis-Abos",
    ],
    deepLink: "/magentatv-zattoo-vergleich/",
  },
  {
    id: "magentatv-flex",
    name: "MagentaTV Flex",
    category: "OTT",
    tagline: "Monatlich kündbares MagentaTV ohne Telekom-Vertrag",
    monthlyPriceLabel: "10,00 € / Monat",
    monthlyPriceNumeric: 10.0,
    twoYearTotalEur: 240.0,
    contractFlex: "Monatlich kündbar",
    channelsTotal: "160+ HD-Sender",
    hdAndPayTv: "Ohne RTL+ Premium (im Flex nicht enthalten)",
    parallelStreams: "3 Streams parallel",
    recordingHours: "50 Std. Cloud-Speicher",
    euPortability: "EU-weit nutzbar",
    latencyNote: "Sehr niedrige Latenz bei Live-Spielen",
    bestFor: "Temporäre Turnier- oder Urlaubsnutzung ohne Bindung",
    pros: [
      "Keine Mindestvertragslaufzeit, monatlich kündbar",
      "Funktioniert unabhängig vom Internetanbieter",
    ],
    cons: [
      "Im Gegensatz zu Smart/SmartStream ohne RTL+ Premium",
    ],
    deepLink: "/magentatv-zattoo-vergleich/",
  },
  {
    id: "zattoo-ultimate",
    name: "Zattoo Ultimate",
    category: "OTT",
    tagline: "Niedrigste Live-Latenz & 90 Tage EU-Urlaubsportabilität",
    monthlyPriceLabel: "13,99 € / Monat",
    monthlyPriceNumeric: 13.99,
    twoYearTotalEur: 335.76,
    contractFlex: "Monatlich kündbar",
    channelsTotal: "250+ Sender",
    hdAndPayTv: "Full HD (1080p50) inkl. Privatsender",
    parallelStreams: "4 Streams (max. 2 RTL-Streams)",
    recordingHours: "100 Aufnahmen (erst ab Ultimate)",
    euPortability: "Bis zu 90 Tage EU + Norwegen & Island",
    latencyNote: "Kategoriebester bei geringer Live-Verzögerung",
    bestFor: "Live-Sport-Fans & Vielreisende in Europa",
    highlightBadge: "Beste EU-Reisenutzung",
    pros: [
      "Über 250 Sender plus eigene kuratierte FAST-Kanäle",
      "Bis zu 90 Tage legale EU-Urlaubsnutzung ohne VPN-Tricks",
      "Sehr geringe Verzögerung bei Live-Übertragungen",
    ],
    cons: [
      "Cloud-Aufnahmen erst im Ultimate-Tarif (nicht in Smart HD / Premium)",
      "Sender der RTL-Gruppe auf maximal 2 parallele Streams begrenzt",
    ],
    deepLink: "/magentatv-zattoo-vergleich/",
  },
  {
    id: "hd-plus-ip",
    name: "HD+ IP / HD+ Stream",
    category: "OTT",
    tagline: "Schlanker Kabel-Ersatz für klassisches Linear-Fernsehen",
    monthlyPriceLabel: "6,99 € / 9,99 € (Stream)",
    monthlyPriceNumeric: 6.99,
    twoYearTotalEur: 167.76,
    contractFlex: "Monatlich kündbar",
    channelsTotal: "100+ HD-Sender",
    hdAndPayTv: "Private & öffentliche HD-Vollprogramme",
    parallelStreams: "1 Stream (HD+ IP) / 2 Mobil (Stream)",
    recordingHours: "Keine Cloud-Aufnahmen (nur Neustart/Mediathek)",
    euPortability: "Ab HD+ Stream (9,99 €) mobil in der EU",
    latencyNote: "Solide Linear-Stabilität",
    bestFor: "Kabel-Umsteiger & ältere Smart-TV-Zuschauer (Zifferntasten)",
    highlightBadge: "Preis-Tipp Kabelersatz",
    pros: [
      "Sehr günstiger Einstieg ab 6,99 € monatlich ohne Laufzeit",
      "Native Smart-TV-App auf Samsung & Panasonic TVs ab Modelljahr 2021",
      "HD+ IP TV-Stick mit klassischer 10er-Zifferntastatur",
    ],
    cons: [
      "Keine Cloud-DVR-Aufnahmefunktion",
      "Keine Pay-TV-Pakete oder SVoD-Bundles wie Netflix",
    ],
    deepLink: "/fernsehen-ohne-kabel/",
  },
  {
    id: "sky-stream",
    name: "Sky Stream",
    category: "Telco",
    tagline: "Sky Q Erlebnis komplett über Internet inkl. Free-TV & Box",
    monthlyPriceLabel: "ab 15,00 € / Monat*",
    monthlyPriceNumeric: 15.0,
    twoYearTotalEur: 360.0,
    contractFlex: "24 Monate",
    channelsTotal: "100+ Free-TV & Sky Sender",
    hdAndPayTv: "Inkl. Sky Entertainment, Netflix & UHD-Option",
    parallelStreams: "Je nach Zusatzoption (Multiscreen)",
    recordingHours: "Playlist / Cloud-Merkliste",
    euPortability: "Sky Go EU-Nutzung inklusive",
    latencyNote: "Optimierte Sky Stream IPTV-Box",
    bestFor: "Sky-Kunden beim Wechsel von Satellit/Kabel auf IP",
    pros: [
      "Ersetzt klassische Sky-Q-Sat/Kabel-Receiver vollständig über WLAN/LAN",
      "Tiefe Verzahnung von Live-TV, Sky-Inhalten und Streaming-Apps",
    ],
    cons: [
      "Bindung an Sky Stream IPTV-Hardware und Paketstruktur",
    ],
    deepLink: "/iptv-android-tv-box/",
  },
  {
    id: "joyn-free",
    name: "Joyn Free (ProSiebenSat.1)",
    category: "Free",
    tagline: "Deutschlands reichweitenstärkste kostenlose Streaming-Plattform",
    monthlyPriceLabel: "0,00 € (Plus+ 6,99–8,99 €)",
    monthlyPriceNumeric: 0,
    twoYearTotalEur: 0,
    contractFlex: "Dauerhaft kostenlos",
    channelsTotal: "70+ Live-Sender gratis",
    hdAndPayTv: "ProSieben, Sat.1, Kabel Eins, ARD, ZDF & Mediathek",
    parallelStreams: "1 Stream (Free) / 3 (Plus+)",
    recordingHours: "Abruf-Mediathek statt DVR",
    euPortability: "Free nicht im Ausland (nur mit Joyn+ eingeschränkt)",
    latencyNote: "In CHIP-Tests 28,19–36,84 Sek. Verzögerung",
    bestFor: "Kostenloses Einsteiger-TV ohne Anmeldung im Browser",
    highlightBadge: "0 € Free-TV Sieger",
    pros: [
      "12,5 Mio. Zuschauer Nettoreichweite (April 2026) komplett gratis",
      "Im Browser ohne Registrierung direkt nutzbar",
    ],
    cons: [
      "Keine RTL-Sender im Gratis-Live-TV",
      "Deutliche Live-Verzögerung bei parallelen Sport-Events; Joyn+ steigt nach 12 Mon. von 6,99 auf 8,99 €",
    ],
    deepLink: "/iptv-kostenlos/",
  },
];

export interface SportsRightEntry {
  id: string;
  competition: string;
  category: "Fußball" | "US- & Motorsport" | "Hallen- & Mannschaftssport";
  primaryPlatforms: string;
  freeTvShare: string;
  monthlyStackCostNote: string;
  highlightedFor: string;
}

export const SPORTS_RIGHTS_2026: SportsRightEntry[] = [
  {
    id: "bundesliga",
    competition: "Fußball-Bundesliga (1. & 2. Liga)",
    category: "Fußball",
    primaryPlatforms: "WOW Live-Sport (Sky) + DAZN Unlimited",
    freeTvShare: "Einzelne Auftakt-/Relegationsspiele (Sat.1 / ARD)",
    monthlyStackCostNote: "Monats-Flex zusammen ca. 70–80 €/Monat; günstiger im 12M-Aktionsabo",
    highlightedFor: "Freitag/Sonntag vs. Samstag-Einzelspiele & Konferenz",
  },
  {
    id: "champions-league",
    competition: "UEFA Champions League",
    category: "Fußball",
    primaryPlatforms: "DAZN Unlimited (Großteil) + Amazon Prime Video (Dienstags-Topspiel)",
    freeTvShare: "Finale (ZDF) mit deutscher/Free-TV-Regelung",
    monthlyStackCostNote: "DAZN + Prime Video (~8,99 €)",
    highlightedFor: "Fast alle Partien bei DAZN, ein Topspiel dienstags bei Prime",
  },
  {
    id: "dfb-pokal",
    competition: "DFB-Pokal",
    category: "Fußball",
    primaryPlatforms: "Sky / WOW Live-Sport (alle 63 Spiele)",
    freeTvShare: "Bis zu 15 Topspiele gratis bei ARD & ZDF",
    monthlyStackCostNote: "Sky/WOW inkl. oder 0 € im Free-TV für Topspiele",
    highlightedFor: "ARD/ZDF kostenlos oder vollständig via WOW Sport",
  },
  {
    id: "dritte-liga-del",
    competition: "3. Liga, Frauen-Bundesliga & PENNY DEL Eishockey",
    category: "Fußball",
    primaryPlatforms: "MagentaSport (Telekom)",
    freeTvShare: "Einzelspiele in den Dritten Programmen (ARD)",
    monthlyStackCostNote: "Auch ohne Telekom-Festnetz monatlich/jährlich buchbar",
    highlightedFor: "Heimat für 3. Liga & deutsches Eishockey",
  },
  {
    id: "handball-basketball",
    competition: "Handball (HBL) & Basketball (BBL), Volleyball, Tischtennis",
    category: "Hallen- & Mannschaftssport",
    primaryPlatforms: "Dyn Sport",
    freeTvShare: "Ausgewählte Partien bei ARD/ZDF/Sport1",
    monthlyStackCostNote: "Einzelsport-Pläne 2026/27 ab 14,50 €/Monat möglich",
    highlightedFor: "Alle deutschen Hallensport-Ligen gebündelt",
  },
  {
    id: "womens-cl",
    competition: "UEFA Women's Champions League",
    category: "Fußball",
    primaryPlatforms: "Disney+ (seit 2025/26)",
    freeTvShare: "Ausgewählte K.-o.-Spiele im Free-TV",
    monthlyStackCostNote: "In regulären Disney+ Abos enthalten",
    highlightedFor: "Direkt im Standard-Disney+-Tarif integriert",
  },
  {
    id: "formel-1-nfl",
    competition: "Formel 1 & NFL RedZone / US-Sport",
    category: "US- & Motorsport",
    primaryPlatforms: "Sky / WOW (Formel 1) · RTL & DAZN (NFL / Super Sports)",
    freeTvShare: "Ausgewählte NFL-Spiele bei RTL Nitro / RTL; 7 F1-Rennen je nach Saisonfenster",
    monthlyStackCostNote: "DAZN Super Sports für US-Sport ohne Bundesliga oft günstiger als Unlimited",
    highlightedFor: "Trennung zwischen F1 (WOW) und NFL (DAZN/RTL)",
  },
  {
    id: "wm-2026-2030",
    competition: "FIFA Fußball-WM 2026 / Frauen-WM 2027 / EM 2028 / WM 2030",
    category: "Fußball",
    primaryPlatforms: "MagentaTV (alle Spiele inkl. Exklusiv-Partien)",
    freeTvShare: "Deutsche Spiele, Eröffnung & Finale bei ARD/ZDF",
    monthlyStackCostNote: "MagentaTV Flex (ca. 10 €/Monat) für Turniermonate beliebt",
    highlightedFor: "Sämtliche Turnierspiele komplett bei MagentaTV",
  },
];

export interface HardwareDeviceEntry {
  name: string;
  osSystem: string;
  priceGuide: string;
  sideloadingAllowed: string;
  remoteType: string;
  lanPort: string;
  verdict: string;
}

export const HARDWARE_DEVICES_2026: HardwareDeviceEntry[] = [
  {
    name: "Fire TV Stick 4K Max (2. Gen)",
    osSystem: "Fire OS 8 (Android)",
    priceGuide: "ca. 45–79 € (Aktionen)",
    sideloadingAllowed: "Ja (für offizielle Player sinnvoll)",
    remoteType: "Sprachfernbedienung (ohne Ziffern)",
    lanPort: "Nur per USB-OTG-Adapter",
    verdict: "Sehr flott, Wi-Fi 6E, volle Store-Auswahl inkl. TiviMate",
  },
  {
    name: "Fire TV Stick 4K Select / HD (2026)",
    osSystem: "Amazon Vega OS (Linux)",
    priceGuide: "ca. 35–55 €",
    sideloadingAllowed: "Nein (Vega OS blockiert Android APKs)",
    remoteType: "Kompaktfernbedienung",
    lanPort: "Nur per Adapter",
    verdict: "Nur für offizielle Amazon Appstore Apps (waipu, Zattoo, Magenta, Joyn)",
  },
  {
    name: "waipu.tv 4K Stick & waipu.tv Box",
    osSystem: "Android TV / Google TV",
    priceGuide: "Stick ab 59,99 € / Box ~99 €",
    sideloadingAllowed: "Ja (Android TV)",
    remoteType: "10er-Zifferntasten & Live-TV-Tasten",
    lanPort: "Box: Ja (Gigabit-LAN) / Stick: WLAN",
    verdict: "Ideal für Kabel-Umsteiger durch echte Programm- und Zahlentasten",
  },
  {
    name: "MagentaTV One (2. Generation)",
    osSystem: "Android TV (Telekom UI)",
    priceGuide: "Miete ~5 €/Mon. oder ~169 € Kauf",
    sideloadingAllowed: "Eingeschränkt Play Store",
    remoteType: "Beleuchtete Ziffern-Fernbedienung",
    lanPort: "Ja (LAN integriert) + Wi-Fi 6",
    verdict: "Stiftung Warentest Note 1,6; extrem reaktionsschnell für Live-TV",
  },
  {
    name: "HD+ IP TV-Stick",
    osSystem: "Android 14 TV",
    priceGuide: "69 € (inkl. 3 Monate HD+ IP)",
    sideloadingAllowed: "Google Play Store",
    remoteType: "Klassische 10er-Tastatur",
    lanPort: "WLAN (32 GB Speicher)",
    verdict: "Stiftung Warentest 1,8; günstigster Komplett-Einstieg ohne Kabeldose",
  },
  {
    name: "Google TV Streamer (4K)",
    osSystem: "Android TV / Google TV 14",
    priceGuide: "ca. 119 €",
    sideloadingAllowed: "Ja (Play Store)",
    remoteType: "Minimalistische Sprachfernbedienung",
    lanPort: "Ja (integrierter Ethernet-Anschluss)",
    verdict: "Chromecast-Nachfolger mit LAN-Buchse für 4K-IPTV & Matter Smart Home",
  },
  {
    name: "Apple TV 4K (3. Gen)",
    osSystem: "tvOS",
    priceGuide: "ca. 169–189 €",
    sideloadingAllowed: "Nein (App Store only)",
    remoteType: "Alu Siri Remote (ohne Ziffern)",
    lanPort: "128-GB-Modell mit Gigabit-LAN",
    verdict: "Referenz für 50fps-Bewegungsglättung & Bildqualität im Heimkino",
  },
];

export const FREE_STREAMING_SERVICES = [
  {
    name: "Joyn Free",
    channels: "70+ Live-TV-Sender",
    highlights: "ProSieben, Sat.1, Kabel Eins, Sixx, DMAX, Eurosport 1, ARD, ZDF, Mediathek",
    limits: "Ohne Anmeldung im Browser; RTL-Gruppe nicht im Gratis-Live-TV; ca. 30 Sek. Latenz",
  },
  {
    name: "Zattoo Free",
    channels: "200+ Sender (inkl. FAST)",
    highlights: "ARD, ZDF, Dritte, Arte, 3sat, internationale Nachrichten & FAST Channels",
    limits: "SD-Qualität, Werbeeinblendung beim Senderwechsel, 30 Std./Monat Limit auf Smart TVs",
  },
  {
    name: "ARD & ZDF Mediathek",
    channels: "Alle öffentlich-rechtlichen Livestreams",
    highlights: "Full-HD 1080p/720p werbefrei, DFB-Pokal-Topspiele, Tatort, Dokus & Live-Events",
    limits: "Reine Senderfamilien der ARD & des ZDF, keine Privatsender",
  },
  {
    name: "Pluto TV Deutschland",
    channels: "100+ kuratierte FAST-Kanäle",
    highlights: "Komplett ohne Konto nutzbar: Film-, Comedy-, Sport-Highlight- & Doku-Streams",
    limits: "Lineare Themenkanäle mit Werbung, kein klassisches RTL/ProSieben Live-Programm",
  },
  {
    name: "Samsung TV Plus / Rakuten TV Free",
    channels: "100+ Smart-TV FAST Channels",
    highlights: "Direkt im Samsung Tizen bzw. per App integriert, keine Zusatzkosten",
    limits: "Werbefinanziert, Fokus auf Spielfilme, Nachrichten und Themen-Bouquets",
  },
];
