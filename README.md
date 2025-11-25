# Magic Radio - Live Streaming App

O aplicație web modernă pentru streaming radio live cu suport pentru redare în fundal pe iOS și Android.

## ✨ Funcționalități

- 🎵 **Streaming Live**: Redare continuă de la Magic Radio
- 📱 **PWA Support**: Funcționează ca aplicație nativă pe mobil
- 🎛️ **Controale Media**: Play/Pause din sistem și lock screen
- 🌙 **Dark Theme**: Design modern dark mode
- 🔊 **Control Volum**: Slider pentru ajustarea volumului
- 🚀 **Anti-Buffering**: Optimizat pentru redare fără întreruperi
- 📡 **Background Play**: Redare continuă în fundal (iOS/Android)

## 🛠 Tehnologii

- **Next.js 15** cu App Router
- **TypeScript** pentru type safety
- **Tailwind CSS** pentru styling
- **shadcn/ui** componente UI
- **Media Session API** pentru controale media
- **Service Worker** pentru PWA

## 📱 Instalare pe Mobil

### iOS (Safari)
1. Deschide https://magic-radio.netlify.app în Safari
2. Apasă pe butonul "Share" (iconița de partajare)
3. Selectează "Add to Home Screen"
4. Apasă "Add" pentru a instala aplicația

### Android (Chrome)
1. Deschide https://magic-radio.netlify.app în Chrome
2. Apasă pe meniul cu trei puncte (⋮)
3. Selectează "Add to Home screen" sau "Install app"
4. Apasă "Install" pentru a instala aplicația

## 🚀 Deployment pe Netlify

1. Fă push la cod pe GitHub/GitLab/Bitbucket
2. Conectează repository-ul la Netlify
3. Setările de build sunt deja configurate în `netlify.toml`
4. Deploy-ul se va face automat

### Manual Deployment
```bash
npm run build
# Încarcă folder-ul .next pe Netlify
```

## 📁 Structură Proiect

```
src/
├── app/
│   ├── layout.tsx          # Layout principal cu meta tag-uri PWA
│   ├── page.tsx           # Pagina principală cu RadioPlayer
│   └── globals.css        # Styling global și dark theme
├── components/
│   ├── RadioPlayer.tsx    # Componenta principală radio
│   └── ui/               # Componente shadcn/ui
├── hooks/
│   └── useAudioPlayer.ts  # Hook custom pentru management audio
public/
├── manifest.json         # PWA manifest
├── sw.js                 # Service Worker
└── icon-*.png           # Iconițe aplicație
```

## 🎧 Caracteristici Audio

### Anti-Buffering
- Preloading automat
- Cache management inteligent
- Reîncercare automată la pierdere conexiune

### Background Play (iOS/Android)
- Media Session API integration
- Controale din lock screen
- Notificări media

### Cross-Platform Compatibility
- iOS Safari (cu PWA install)
- Android Chrome (cu PWA install)
- Desktop browsers
- Responsive design

## 🔧 Configurări

### Stream URL
Modifică URL-ul în `src/components/RadioPlayer.tsx`:
```typescript
streamUrl = 'https://eu4.fastcast4u.com/proxy/tsaradio/stream'
```

### Meta Informații
Actualizează metadata în `src/app/layout.tsx`:
```typescript
title: "Magic Radio - Live Streaming"
description: "Magic Radio - Ascultă live muzica preferată"
```

## 🌐 PWA Features

- **Offline Support**: Cache pentru resurse esențiale
- **App Icon**: Iconiță personalizată pe home screen
- **Splash Screen**: Ecran de pornire personalizat
- **Full Screen**: Rulează în mod fullscreen
- **No Browser UI**: Fără bară de adrese vizibilă

## 📊 Performance

- **Lazy Loading**: Componente încărcate la nevoie
- **Optimized Bundle**: Build optimizat cu Next.js
- **Service Worker**: Cache inteligent pentru resurse
- **Minimal Bundle**: Doar dependințele necesare

## 🐛 Troubleshooting

### Audio nu pornește pe iOS
- Asigură-te că aplicația este instalată ca PWA
- Verifică dacă permisiunile media sunt acordate
- Încearcă redarea cu ecranul deschis mai întâi

### Buffering frecvent
- Verifică conexiunea la internet
- Aplicația va reîncerca automat redarea
- Stream-ul are backup-uri integrate

### PWA nu se instalează
- Verifică dacă browser-ul suportă PWA
- Asigură-te că site-ul are HTTPS
- Încearcă dintr-un tab privat

## 📝 License

Proiect dezvoltat pentru Magic Radio. Toate drepturile rezervate.