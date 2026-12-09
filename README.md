# Natatkowy Quiz Testerowski — wersja PWA (telefon / tablet)

Ta sama apka co `quiz-app`, ale **bez Pythona**. Wszystko dzieje się w przeglądarce, więc
da się ją zainstalować na iPhonie 12 i na tablecie z Androidem, i działa offline.

## Co się zmieniło względem wersji z `quiz-app`

| element | było | jest |
|---|---|---|
| baza pytań | `pytania.json` przez serwer | `pytania.js` wczytywany bezpośrednio |
| obrazki | PNG, 1,58 MB | WebP, 0,50 MB |
| wyniki | `wyniki.txt` na dysku | `localStorage` w przeglądarce |
| serwer | `quiz.py` na porcie 8765 | niepotrzebny |
| offline | nie | tak (service worker) |

Wszystkie 266 pytań, uzasadnienia i 27 obrazków są na miejscu. Doszło: przycisk „Przerwij",
„Wyczyść historię", łamanie długich uzasadnień na akapity a)/b)/c) i większe przyciski pod kciuk.

## Pliki

```
index.html               całe UI
pytania.js               266 pytań ISTQB CTFL 4.0
img/                     27 obrazków (WebP)
manifest.webmanifest     nazwa, ikony, kolory aplikacji
sw.js                    service worker — tryb offline
icon-*.png               ikony aplikacji
start-lokalnie.bat       test na komputerze
```

## Egzaminy próbne

Trzeci przycisk na ekranie startowym, **⏱️ Egzaminy próbne**, prowadzi do 6 zestawów (A–F).
Każdy to 40 pytań w kolejności z arkusza ISTQB i 60 minut na całość, a próg zaliczenia to 65% (26/40).
Zbiory E i F są tłumaczone z angielskiego. 26 dodatkowych pytań z A (A1–A26) zostaje tylko w trybach losowych.

- W trakcie nie ma podpowiedzi: zaznaczasz, przechodzisz dalej, możesz wrócić i zmienić odpowiedź (siatka 1–40).
- Zegar liczy od zapisanej godziny końca. Po 60 minutach egzamin kończy się sam, a puste pytania liczą się jako błędne.
- Zamknięcie apki nie gubi egzaminu: na ekranie startowym pojawi się „Wznów”. Zegar w tym czasie leci dalej.
- Na końcu: wynik, ZDANE/NIEZDANE, czas, wynik w rozdziałach sylabusa i przegląd odpowiedzi
  (domyślnie tylko błędne, zwinięte; po rozwinięciu Twoja odpowiedź, poprawna i uzasadnienie).
- Każdy ukończony egzamin zapisuje się z odpowiedziami: w **📊 Statystykach** przy wyniku jest przycisk **🔍 Szczegóły**,
  który otwiera ten sam przegląd (Twoja odpowiedź, poprawna, uzasadnienie). Egzaminy sprzed tej zmiany mają tylko wynik.
- Statystyki pokazują 10 ostatnich wyników, przycisk **Pokaż więcej** odsłania kolejne.

---

## 1. Test na komputerze

Kliknij dwa razy `start-lokalnie.bat`. Otworzy się `http://localhost:8000`.
Okno konsoli zamknij dopiero po skończeniu — trzyma serwer.

> Otwarcie `index.html` podwójnym kliknięciem (bez serwera) też pokaże quiz,
> ale nie zadziała wtedy tryb offline ani instalacja — do tego potrzebny jest adres `http(s)://`.

## 2. Wrzucenie do sieci — GitHub Pages (za darmo)

Telefon musi skądś pobrać stronę, i to koniecznie po **HTTPS** — bez tego iPhone nie
zainstaluje aplikacji. Najprościej przez GitHub Pages:

1. Załóż konto na [github.com](https://github.com) (jeśli nie masz).
2. Kliknij **New repository** → nazwa np. `quiz-testerowski` → **Public** → **Create**.
3. Na stronie nowego repo: **uploading an existing file** → przeciągnij *zawartość* folderu
   `quiz-pwa` (wszystkie pliki **i folder `img`**) → **Commit changes**.
   Ważne: wrzucasz zawartość folderu, nie sam folder — `index.html` musi wylądować na samej górze repo.
4. **Settings** → **Pages** → w „Branch" wybierz `main` i `/ (root)` → **Save**.
5. Po 1–2 minutach odśwież tę stronę — pojawi się adres w stylu
   `https://twojanazwa.github.io/quiz-testerowski/`. To jest link do apki.

Aktualizacja później: wrzucasz zmienione pliki w to samo miejsce — telefon podciągnie zmiany
sam przy następnym uruchomieniu online.

> Alternatywy, gdyby GitHub nie pasował: [netlify.com/drop](https://app.netlify.com/drop)
> (przeciągasz folder, adres w 10 sekund, bez konta na start) albo dowolny hosting z HTTPS.

## 3. Instalacja na iPhonie 12

1. Otwórz ten adres **w Safari** (nie w Chrome — na iOS tylko Safari umie instalować).
2. Przycisk **Udostępnij** na dole (kwadrat ze strzałką w górę).
3. Przewiń w dół → **Do ekranu początkowego** → **Dodaj**.
4. Ikona kotka pojawi się na ekranie. Uruchomiona stamtąd apka nie ma paska przeglądarki
   i działa bez internetu.

Uruchom ją raz przy włączonym internecie — wtedy zapisze sobie wszystkie pytania i obrazki na telefonie.

## 4. Instalacja na tablecie z Androidem

1. Otwórz adres w **Chrome**.
2. Chrome sam pokaże pasek **„Zainstaluj aplikację"** — albo użyj menu ⋮ → **Zainstaluj aplikację**
   / **Dodaj do ekranu głównego**. Na ekranie startowym quizu jest też własny przycisk **Zainstaluj**.
3. Tak samo: pierwsze uruchomienie online zapisuje całość do pracy offline.

## 5. Bez wrzucania do internetu (wariant domowy)

Jeśli nie chcesz nic publikować, a telefon i komputer są w tym samym Wi-Fi:
odpal `start-lokalnie.bat` i na telefonie wejdź na `http://IP-komputera:8000`
(IP sprawdzisz komendą `ipconfig`). Quiz zadziała, ale **nie da się go zainstalować ani używać offline**
— na zwykłym `http://` przeglądarki blokują tę funkcję. Do pełnej apki potrzebny jest punkt 2.

---

## Uwagi

- Wyniki siedzą w pamięci przeglądarki na danym urządzeniu. Nie synchronizują się między
  telefonem a komputerem, i znikną, jeśli wyczyścisz dane strony.
- Kroje pisma (Baloo 2, Quicksand) pobierane są z Google Fonts. Offline apka użyje
  czcionki systemowej — wygląda odrobinę inaczej, działa tak samo.
- Chcesz plik `.apk` na tablet albo apkę w App Store? Wtedy trzeba opakować to
  w [Capacitor](https://capacitorjs.com) — do iOS potrzebny jest Mac i konto Apple Developer.
