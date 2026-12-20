# Ewidencja sprzętu IT

Prosta aplikacja do ewidencji sprzętu IT z logowaniem. Next.js + Supabase (logowanie i baza) + Vercel (wdrożenie).

- Aplikacja: https://ewidencja-sprzetu-theta.vercel.app (lista sprzętu pod `/protected`)
- Bez zalogowania nie widać żadnych danych.

## Funkcje
- Logowanie e-mailem i hasłem
- Lista sprzętu, formularz dodawania urządzenia
- Filtr po statusie (w użyciu, wolny, w serwisie)
- Zmiana statusu z poziomu listy

## Jak uruchomić lokalnie
1. Zainstaluj Node.js i Git, sklonuj repozytorium i wykonaj `npm install`.
2. Skopiuj `.env.example` do `.env.local` i uzupełnij zmienne (poniżej).
3. W Supabase uruchom w SQL Editor skrypt tworzący tabelę `equipment` (plik `supabase/setup.sql`).
4. `npm run dev`, aplikacja działa pod http://localhost:3000.

## Zmienne środowiskowe
- `NEXT_PUBLIC_SUPABASE_URL`: adres projektu Supabase
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: publiczny klucz Supabase (publishable/anon)

Pliku `.env.local` nie ma w repozytorium. Na Vercelu te same zmienne ustawiłem w Settings → Environment Variables.

## Zabezpieczenia
Dane chroni Row Level Security w Supabase: tabela `equipment` jest dostępna tylko dla zalogowanych użytkowników (odczyt, dodawanie, edycja). Dodatkowo strona sprawdza zalogowanie po stronie serwera.

## Z jakiego AI korzystałem
Claude (Anthropic): prowadził mnie krok po kroku i wygenerował kod strony oraz skrypt SQL. Przeczytałem kod i wiem, co robi każdy plik.

## Na czym utknąłem i jak to rozwiązałem
- **PowerShell blokował `npx`** (zablokowane skrypty): `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.
- **Błąd „Invalid supabaseUrl"**: wpisałem zmienne w terminalu zamiast w pliku `.env.local`. Przeniosłem je do pliku.
- **`permission denied for table equipment`**: oprócz polityk RLS trzeba było nadać roli `authenticated` uprawnienia (`grant select, insert, update`).
- **Brak Git na komputerze**: zainstalowałem go i skonfigurowałem imię oraz e-mail.
- **Vercel pokazywał „environment variables required"**: brakowało zmiennej z adresem Supabase, a po dodaniu zmiennych trzeba było zrobić Redeploy.