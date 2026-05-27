# olta

Yerel deneyim rezervasyon uygulaması. 22–35 yaş, deneyim ekonomisi. iOS mobile-first; Expo (RN) + Expo Router.

> "Olta atmak" — bir deneyime ilmek atmak. Mercan ana renk, modern grotesk + sınırlı italic serif aksan, açık gri zemin.

## Bu PR'da ne var

- Tasarım sistemi (token'lar): renk (light + dark), spacing, radii, shadows, motion, tipografi.
- Self-host fontlar: Bricolage Grotesque (display), Instrument Serif italic (aksan), Inter (UI).
- Primitive bileşenler: `Button`, `Card`, `Pill`, `Sticker` (Reanimated wiggle), `ThemedText`/`ThemedView`.
- Onboarding: ilgi alanı seçici, min 3, stagger fade-in.
- Anasayfa (`keşif`): header overline + Bricolage başlık + italic accent + 3 yatay scroll bölüm (Bu hafta öne çıkanlar / Sana göre / Yakınında) — match score sticker'lı kartlar.
- 5'li bottom-tab nav: keşif / sana / ara / biletler / sen (lucide ikonlar, fill on focus).
- Dark mode: sistem tercihi otomatik.
- Haptic feedback (Light) primary butonlarda.

Diğer 4 tab (sana/ara/biletler/sen) doğru voice ile stub — sonraki PR'larda gerçek içerik.

## Çalıştırma

```bash
cd olta
npm install
npm run ios     # macOS — iOS simülatörü
npm run android # Android emülatörü
npm run web     # Tarayıcıda hızlı önizleme (native his eksik)
```

## Yapı

```
src/
  app/                 # Expo Router (file-based)
    _layout.tsx        # font yükle + Stack
    onboarding.tsx     # initial route
    (tabs)/
      _layout.tsx      # bottom-tab nav
      index.tsx        # keşif (home)
      sana.tsx · ara.tsx · biletler.tsx · sen.tsx
  components/
    themed-text.tsx · themed-view.tsx
    experience-card.tsx · stub-screen.tsx
    ui/                # button · card · pill · sticker
  constants/
    theme.ts           # Colors · FontFamily · Typography · Spacing · Radii · Shadow · Motion
  data/
    experiences.ts     # mock — MVP'de Supabase'e taşınır
  hooks/
    use-theme.ts · use-color-scheme.ts
```

## Yön kararı

"Olgun + Keşif/Eğlenceli" — açık gri zemin (krem değil), modern grotesk + sınırlı italik serif aksan, mercan ana renk (#FF4A24) + saffron pop (sticker). Karaktere sahip ama oyuncak değil.

Sıradakiler: detay sayfası, checkout, başarı, waitlist, biletler, sen — sonra Faz 1 backend.
