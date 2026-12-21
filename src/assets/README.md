# TaskFlow Backend

Frontenddan alohida ishlaydigan REST API. v0.2: Foundation + Auth + Users + Workspaces + Projects + Kanban + Tasks + Activity.

**Mavjud v0.1 loyihani yangilash:** [UPGRADE_v0.2.md](UPGRADE_v0.2.md). `.env` va database’ni saqlagan holda yangi migration qo‘llanadi. Postman to‘plami: `postman/TaskFlow_v0.2.postman_collection.json`.

**Stack:** Node.js 24 LTS, NestJS 11, TypeScript, PostgreSQL, Prisma ORM 7.

React, Angular yoki mobil client faqat HTTP API orqali ulanadi. Backendda frontend kodi yoki Supabase Auth bog‘liqligi yo‘q. Oldingi loyiha rejasidagi Supabase varianti alohida backend talabi asosida almashtirildi.

## Tez ishga tushirish

Kerak: Node.js 24, npm va Docker Compose. Windows’da Docker Desktop ishlayotgan bo‘lsin.

```sh
npm ci
node scripts/init-env.mjs
docker compose up -d db mailpit
npm run prisma:generate
npm run db:migrate
npm run build
npm start
```

- API: http://localhost:3000/api/v1
- Swagger: http://localhost:3000/api/docs
- Swagger JSON: http://localhost:3000/api/docs-json
- Test email inbox: http://localhost:8025

`init-env.mjs` lokal `.env` uchun yangi secretlar yaratadi, mavjud faylni almashtirmaydi. `.env` git’ga kiritilmaydi. Compose paroli faqat lokal development uchun. Production’da alohida database, secretlar, TLS va SMTP credentials sozlang.

Development:

```sh
npm run build
npm run dev
```

`tsc` va Node watch parallel ishlaydi. Birinchi `build` server uchun boshlang‘ich `dist` katalogini tayyorlaydi.

## Papkalar

```text
src/
  main.ts              # bootstrap
  app.ts               # CORS, Helmet, rate limits, global validation, Swagger
  app.module.ts        # modullar va health endpointlar
  config.ts            # startup env validation
  common/              # HTTP errors, request ID, guards, crypto
  database/            # Prisma lifecycle va PostgreSQL connection pool
  auth/                # login, email verification, sessions, reset
  users/               # shaxsiy profil
  workspaces/          # multi-tenant a’zolik va rollar
  projects/            # project, board, ustunlar va activity
  tasks/               # CRUD, qidiruv, versiyalar va atomar ko‘chirish
  mail/                # encrypted transactional outbox va SMTP worker
prisma/
  schema.prisma
  migrations/          # versionlangan SQL
test/                  # unit va haqiqiy PostgreSQL integration testlari
docs/                  # qarorlar, API contract va keyingi bosqichlar
```

Modulli monolit tanlandi: modullar alohida mas’uliyatga ega, bitta servis sifatida deploy qilinadi. Mikroservislar, Redis va broker hozircha kerak emas. DB transaction va HTTP chegaralari ko‘rinib turadi; oddiy CRUD ustiga foydasiz universal repository qavati qo‘shilmagan.

## Auth oqimi

1. `POST /auth/register` — ism, email, parol. Email normalize qilinadi; parol scrypt bilan hash qilinadi. HTTP 202 qaytadi va verifikatsiya xati transactional outbox’ga yoziladi.
2. Mailpit’dan xatni oching. Undagi URL frontend uchun: lokal frontend hali bo‘lmasa linkni ochish o‘rniga uning `#token=...` qismini oling.
3. `POST /auth/verify-email` ga `{ "token": "..." }` yuboring. Token bir martalik.
4. `POST /auth/login` — response’da access token; HttpOnly cookie’da refresh token.
5. Himoyalangan so‘rovlarga `Authorization: Bearer <accessToken>` qo‘shing.
6. `POST /auth/refresh` — cookie bilan yangi access/refresh juftligi. Eski refresh qayta ishlatilsa shu sessiya bekor bo‘ladi.
7. `POST /auth/logout` — cookie bilan sessiya bekor qilinadi. Uning access tokeni ham darhol yaroqsiz bo‘ladi.

Parol talabi: **12–128 belgi**. Oldingi UI maketdagi 8 belgilik hint frontend implementatsiyasida shunga moslashtirilishi kerak. Parol trim qilinmaydi. Tasdiqlash emaili 24 soat, reset emaili 30 daqiqa, access token 15 daqiqa, sessiya 7 kun amal qiladi. Email qayta yuborishda 60 soniyalik cooldown bor. Verification emaili jo‘natilishi uchun alohida xizmat sotib olish shart emas — lokal Mailpit yetarli.

### Frontend ulanishi

```ts
const response = await fetch('http://localhost:3000/api/v1/auth/login', {
  method: 'POST',
  credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});
const data = await response.json();
```

Access tokenni React/Angular memory state’da saqlang. Refresh tokenni JavaScript o‘qimaydi. Sahifa reload bo‘lganda refresh endpoint orqali access token oling. Client refresh so‘rovlarini **single-flight** qilsin: bitta vaqtda bir sessiya uchun bitta refresh. Parallel eskirgan refresh so‘rovi replay sifatida sessiyani bekor qiladi. Logout boshqa tablarga client tomonidan uzatilishi mumkin.

Email linkdagi token `window.location.hash` orqali olinadi va JSON body’da API’ga yuboriladi; token qabul qilingach URL’dan olib tashlanadi. API GET bilan accountni tasdiqlamaydi, shuning uchun email scanner linkni ochib tokenni avtomatik sarflamaydi.

`WEB_ORIGIN` frontend manzili bilan aynan mos bo‘lishi kerak. Production’da cookie `Secure`, `HttpOnly`, `SameSite=Lax` va `__Secure-` prefix bilan yuboriladi. Alohida frontend/API domenlari **bir xil site ostida** bo‘lishi kerak, masalan `app.example.com` va `api.example.com`. Turli site’lar orasida cookie ishlatish ushbu versiyada qo‘llab-quvvatlanmaydi.

## Workspace rollari

| Amal | OWNER | ADMIN | MEMBER |
|---|---|---|---|
| Workspace va a’zolarni ko‘rish | Ha | Ha | Ha |
| Workspace nomini o‘zgartirish | Ha | Ha | Yo‘q |
| A’zo qo‘shish, rol o‘zgartirish, a’zoni chiqarish | Ha | Yo‘q | Yo‘q |
| Owner’ni chiqarish yoki demote qilish | Yo‘q | Yo‘q | Yo‘q |

A’zo qo‘shish hozircha mavjud va emaili tasdiqlangan foydalanuvchi uchun ishlaydi. Email invitation va ownership transfer keyingi bosqich. Workspace a’zosi bo‘lmagan odamga 404 qaytadi; boshqa tenant mavjudligi oshkor qilinmaydi. Barcha tashqi id qiymatlari UUID tekshiruvidan o‘tadi.

## Tekshiruvlar

```sh
npm run typecheck
npm test
npm run test:integration
npm audit --omit=dev --audit-level=high
```

Integration runner disposable **haqiqiy PostgreSQL** ochadi, migration’ni qo‘llaydi va HTTP so‘rovlarini bajaradi; DB mock ishlatilmaydi. PostgreSQL binary’larini `embedded-postgres` faqat test uchun olib keladi. CI’da `TEST_DATABASE_URL` berilsa, alohida test database ishlatiladi. URL ichidagi database nomida `test` bo‘lishi shart. Bu database’dagi test ma’lumotlari tozalanadi — production URL ishlatmang.

Fresh install’da generator:

```sh
npm run prisma:generate
```

`src/generated/` va `dist/` qayta yaratiladigan kataloglar. Dependency versiyalar `package-lock.json` bilan qulflangan. `effect` uchun override Prisma 7 transitive dependency’sidagi security advisory’ni yopadi; dependency update’da qayta ko‘rib chiqilsin.

## Docker API

Avval yuqoridagi lokal migration buyrug‘ini bajaring, keyin:

```sh
docker compose --profile app up -d --build api
```

Image non-root user’da ishlaydi va faqat production dependency’larni saqlaydi. Migration ilova startup’ida avtomatik bajarilmaydi; release jarayonida bir marta alohida bajariladi. Docker build va Compose bu muhitda Docker mavjud bo‘lmagani uchun bajarib tekshirilmagan; HTTP integratsiya testlari real PostgreSQL’da tekshirilgan.

## Operatsion chegaralar

- Rate limiter hozir bitta process xotirasida. Bir nechta replica uchun umumiy store yoki gateway limiter kerak.
- `trust proxy` yoqilmagan. Reverse proxy qo‘shilganda aniq ishonchli proxy hop/subnet’larni belgilang; barcha `X-Forwarded-For` qiymatlariga ishonmang.
- SMTP outbox kamida bir marta yetkazishni ko‘zlaydi; SMTP qabul qilgach process uzilsa xat qayta yuborilishi mumkin. 8 ta muvaffaqiyatsiz urinishdan keyin `deadAt` yoziladi. Bunday xatlar operatsion kuzatuvga olinishi kerak.
- Outbox payload AES-256-GCM bilan shifrlangan. Kalitni yo‘qotish navbatdagi xatlarni o‘qib bo‘lmas holga keltiradi. Production secret rotation alohida rejalashtiriladi.
- Cleanup: `npm run build` dan so‘ng `node scripts/cleanup.mjs`; 30 kundan ko‘proq oldin muddati tugagan sessiya va email tokenlarini olib tashlaydi. Live sessiyalarning eski refresh hash’lari replay detection uchun saqlanadi.
- Barcha loglar metadata bilan cheklangan: Authorization, cookie, request body, parol va email tokenlari log qilinmaydi.

## Keyingi bosqich

Comments → attachments → autentifikatsiyalangan realtime. Projects, ustunlar, Tasks va activity v0.2’da ishlaydi. To‘liq MVP hali tugamagan.
