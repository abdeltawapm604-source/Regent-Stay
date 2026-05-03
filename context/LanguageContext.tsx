"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export const translations = {
  EN: {
    home: "Home", hotels: "Hotels", experiences: "Experiences", about: "About", login: "Login",
    badge: "The Ultimate Hotel Experience", title1: "Discover Your Perfect", title2: "Getaway Destination",
    desc: "Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today with Regent Stay.",
    dest: "Destination", destPlaceholder: "Where to?", searchPlaceholder: "Search countries, cities...",
    checkIn: "Check in", checkOut: "Check out", guests: "Guests", adults: "Adults", children: "Children",
    adultsDesc: "Ages 13 or above", childrenDesc: "Ages 0-12", searchBtn: "Search", noResults: "No destinations found",
    resultsFor: "Results for", allDestinations: "All Destinations", showing: "Showing", propertiesFor: "properties for",
    from: "from", to: "to", bookNow: "Book Now", priceFrom: "From",
    featuredBadge: "Iconic Properties", featuredTitle1: "Curated", featuredTitle2: "Hotels & Resorts", viewAll: "View All Properties",
    discover: "Discover",
    footerDesc: "Experience the pinnacle of luxury and comfort. Discover our curated collection of extraordinary hotels and exclusive sanctuaries around the globe.",
    explore: "Explore", company: "Company", newsletter: "Newsletter", subscribeText: "Subscribe for exclusive offers and news.",
    emailPlaceholder: "Email address", rights: "Regent Stay. All rights reserved."
  },
  FR: {
    home: "Accueil", hotels: "Hôtels", experiences: "Expériences", about: "À propos", login: "Connexion",
    badge: "L'expérience Hôtelière Ultime", title1: "Découvrez votre", title2: "Destination de Rêve",
    desc: "Un luxe et un confort sans précédent vous attendent dans les hôtels et complexes les plus exclusifs du monde.",
    dest: "Destination", destPlaceholder: "Où aller ?", searchPlaceholder: "Rechercher des pays...",
    checkIn: "Arrivée", checkOut: "Départ", guests: "Voyageurs", adults: "Adultes", children: "Enfants",
    adultsDesc: "13 ans ou plus", childrenDesc: "0-12 ans", searchBtn: "Rechercher", noResults: "Aucune destination trouvée",
    resultsFor: "Résultats pour", allDestinations: "Toutes les destinations", showing: "Affichage de", propertiesFor: "propriétés pour",
    from: "du", to: "au", bookNow: "Réserver", priceFrom: "À partir de",
    featuredBadge: "Propriétés Emblématiques", featuredTitle1: "Sélection", featuredTitle2: "d'Hôtels & Resorts", viewAll: "Voir toutes les propriétés",
    discover: "Découvrir",
    footerDesc: "Découvrez le summum du luxe et du confort. Découvrez notre collection de sanctuaires exclusifs à travers le monde.",
    explore: "Explorer", company: "Entreprise", newsletter: "Newsletter", subscribeText: "Abonnez-vous pour des offres exclusives.",
    emailPlaceholder: "Adresse e-mail", rights: "Regent Stay. Tous droits réservés."
  },
  TR: {
    home: "Ana Sayfa", hotels: "Oteller", experiences: "Deneyimler", about: "Hakkımızda", login: "Giriş",
    badge: "En İyi Otel Deneyimi", title1: "Mükemmel Tatil", title2: "Noktanızı Keşfedin",
    desc: "Dünyanın en seçkin otel ve tatil köylerinde benzersiz lüks ve konfor sizi bekliyor.",
    dest: "Hedef", destPlaceholder: "Nereye?", searchPlaceholder: "Ülke, şehir arayın...",
    checkIn: "Giriş", checkOut: "Çıkış", guests: "Misafirler", adults: "Yetişkin", children: "Çocuk",
    adultsDesc: "13 yaş ve üzeri", childrenDesc: "0-12 yaş", searchBtn: "Ara", noResults: "Hedef bulunamadı",
    resultsFor: "Sonuçlar:", allDestinations: "Tüm Hedefler", showing: "Gösteriliyor", propertiesFor: "tesis,",
    from: "başlangıç", to: "bitiş", bookNow: "Rezervasyon Yap", priceFrom: "Başlangıç",
    featuredBadge: "İkonik Tesisler", featuredTitle1: "Özenle Seçilmiş", featuredTitle2: "Oteller ve Tatil Köyleri", viewAll: "Tüm Tesisleri Gör",
    discover: "Keşfet",
    footerDesc: "Lüks ve konforun zirvesini yaşayın. Dünya çapındaki olağanüstü oteller koleksiyonumuzu keşfedin.",
    explore: "Keşfet", company: "Şirket", newsletter: "Bülten", subscribeText: "Özel teklifler için abone olun.",
    emailPlaceholder: "E-posta adresi", rights: "Regent Stay. Tüm hakları saklıdır."
  },
  AR: {
    home: "الرئيسية", hotels: "فنادق", experiences: "تجارب", about: "حول", login: "تسجيل الدخول",
    badge: "تجربة فندقية لا مثيل لها", title1: "اكتشف وجهتك", title2: "المثالية لقضاء العطلة",
    desc: "رفاهية وراحة لا مثيل لها في انتظارك في أفخم الفنادق والمنتجعات في العالم. ابدأ رحلتك اليوم.",
    dest: "الوجهة", destPlaceholder: "إلى أين؟", searchPlaceholder: "ابحث عن دول، مدن...",
    checkIn: "الوصول", checkOut: "المغادرة", guests: "الضيوف", adults: "بالغين", children: "أطفال",
    adultsDesc: "13 سنة فما فوق", childrenDesc: "0-12 سنة", searchBtn: "بحث", noResults: "لم يتم العثور على وجهات",
    resultsFor: "نتائج البحث عن", allDestinations: "جميع الوجهات", showing: "عرض", propertiesFor: "أماكن إقامة لـ",
    from: "من", to: "إلى", bookNow: "احجز الآن", priceFrom: "تبدأ من",
    featuredBadge: "عقارات أيقونية", featuredTitle1: "مجموعة مختارة", featuredTitle2: "من الفنادق والمنتجعات", viewAll: "عرض جميع العقارات",
    discover: "اكتشف",
    footerDesc: "جرب قمة الرفاهية والراحة. اكتشف مجموعتنا المختارة من الفنادق الاستثنائية والملاذات الحصرية حول العالم.",
    explore: "استكشف", company: "الشركة", newsletter: "النشرة الإخبارية", subscribeText: "اشترك للحصول على العروض الحصرية.",
    emailPlaceholder: "البريد الإلكتروني", rights: "ريجينت ستاي. جميع الحقوق محفوظة."
  }
};

type Language = keyof typeof translations;

interface LanguageContextType {
  currentLang: Language;
  setLang: (lang: Language) => void;
  t: typeof translations.EN;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLang, setCurrentLang] = useState<Language>("EN");
  const t = translations[currentLang];
  const isRTL = currentLang === "AR";

  return (
    <LanguageContext.Provider value={{ currentLang, setLang: setCurrentLang, t, isRTL }}>
      <div dir={isRTL ? "rtl" : "ltr"} className="w-full">
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error();
  }
  return context;
}