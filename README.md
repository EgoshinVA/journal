# Журнал строительно-монтажных работ

Система учёта выполненных строительно-монтажных работ на объекте.  
Монорепо: frontend + backend + база данных, поднимается одной командой.

---

## Стек

### Frontend — `apps/frontend`

| Технология | Почему |
|---|---|
| **React 18 + TypeScript** | Стандарт для современных SPA, строгая типизация исключает целый класс ошибок |
| **Vite** | Быстрая сборка и HMR в dev-режиме, минимальный конфиг |
| **Redux Toolkit + RTK Query** | RTK Query берёт на себя кэширование, инвалидацию и состояние запросов — не нужно писать это руками |
| **React Hook Form + Zod** | Валидация форм без лишних ре-рендеров, схема одновременно даёт типы и рантайм-проверку |
| **Tailwind CSS** | Утилитарные классы прямо в разметке, не надо придумывать названия классов и переключаться между файлами |
| **FSD (Feature-Sliced Design)** | Слои зависят только вниз (`shared → entities → features → widgets → pages`), легко найти любой модуль и добавить новый не сломав существующее |

### Backend — `apps/backend`

| Технология | Почему |
|---|---|
| **NestJS 10** | Модульная архитектура из коробки, DI-контейнер, декораторы — код структурирован без лишних договорённостей |
| **TypeORM** | Нативная интеграция с NestJS, миграции как код, декораторы на entity |
| **PostgreSQL 16** | Надёжная реляционная БД, `numeric` для точных вычислений объёма, soft delete через `deleted_at` |
| **Passport.js + JWT** | Access + refresh токены, refresh хранится в БД хешированным (bcrypt) — при утечке БД токены нельзя использовать |
| **Swagger (@nestjs/swagger)** | Документация генерируется автоматически из декораторов, всегда актуальна |

### Инфраструктура

| Технология | Почему |
|---|---|
| **Docker + docker-compose** | Воспроизводимая среда на любой машине, не нужно устанавливать PostgreSQL локально |
| **nginx** | Раздаёт собранный фронт и проксирует `/api` на бэкенд — один порт 80 для всего |
| **Multi-stage Dockerfile** | Образы в продакшне не содержат исходников и dev-зависимостей |

---

## Запуск через Docker (рекомендуется)

**Требования:** Docker 24+, docker-compose v2

```bash
# 1. Создать .env из примера
cp .env.example .env

# 2. Запустить
docker compose up --build
```

При первом запуске автоматически:
- накатятся миграции БД
- заполнятся справочники (15 видов работ, 8 единиц измерения, 5 бригадиров)
- создадутся тестовые пользователи

### Адреса

| Сервис | URL |
|---|---|
| Приложение | http://localhost |
| Swagger | http://localhost:3001/api/docs |
| PostgreSQL | localhost:5432 |

### Тестовые пользователи

| Email | Пароль | Роль |
|---|---|---|
| admin@journal.dev | admin123 | admin |
| user@journal.dev | user1234 | user |

`admin` — полный доступ включая управление справочниками  
`user` — журнал работ, редактирование только своих записей

---

## Локальная разработка (без Docker)

Понадобится локальный PostgreSQL. Настройте подключение в `apps/backend/.env`.

```bash
# Backend
cd apps/backend
cp .env.example .env       # прописать DATABASE_HOST=localhost
npm install
npm run migrate:dev        # накатить миграции
npm run seed:dev           # заполнить начальные данные
npm run start:dev          # → http://localhost:3001/api
```

```bash
# Frontend (отдельный терминал)
cd apps/frontend
npm install
npm run dev                # → http://localhost:3000
# Vite автоматически проксирует /api → localhost:3001
```

---

## Структура проекта

```
journal/
├── apps/
│   ├── frontend/
│   │   └── src/
│   │       ├── app/          # store, router, провайдеры
│   │       ├── pages/        # journal, auth, references
│   │       ├── widgets/      # journal-table, journal-form, reference-table
│   │       ├── features/     # filter-by-date, delete-entry
│   │       ├── entities/     # journal-entry, work-type, unit, foreman, auth
│   │       └── shared/       # api (RTK Query), ui-kit, lib
│   │
│   └── backend/
│       └── src/
│           ├── modules/      # auth, users, work-types, units, foremen, journal-entries
│           ├── database/
│           │   ├── entities/    # TypeORM entities
│           │   ├── migrations/  # SQL-миграции
│           │   └── seeds/       # начальные данные
│           ├── common/       # decorators, guards, filters, interceptors
│           └── config/       # app.config, typeorm.config
│
├── docker-compose.yml
├── .env.example
└── README.md
```