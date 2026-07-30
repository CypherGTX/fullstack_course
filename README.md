# 🚀 Web Development Bootcamp — Practice Repository

Репозиторій для практичних робіт курсу **[The Complete Web Development Bootcamp (Udemy)](https://www.udemy.com/course/the-complete-web-development-bootcamp)**.

- 📚 Курс: The Complete Web Development Bootcamp — Dr. Angela Yu
- 🔗 Посилання: https://www.udemy.com/course/the-complete-web-development-bootcamp
- 🛠 Стек практики: Node.js / npm (+ HTML, CSS, vanilla JS на ранніх уроках)

---

## 📁 Архітектура репозиторію

Структура папок відповідає секціям курсу. Кожна секція — окрема папка з наскрізною нумерацією, всередині — папки конкретних уроків/завдань.

```
.
├── 01-html-css-basics/
│   ├── lesson-01-intro-to-html/
│   ├── lesson-02-css-fundamentals/
│   └── lesson-03-flexbox-grid/
├── 02-javascript-fundamentals/
│   ├── lesson-01-variables-datatypes/
│   ├── lesson-02-control-flow/
│   └── lesson-03-functions/
├── 03-dom-jquery/
├── 04-git-github/
├── 05-backend-nodejs/
├── 06-express-apis/
├── 07-databases-mongodb/
├── 08-sql-postgresql/
├── 09-authentication/
├── 10-react/
├── projects/
│   ├── project-01-<name>/
│   └── project-02-<name>/
├── .gitignore
└── README.md
```

**Правила:**
- Кожен урок / практичне завдання = окрема папка з власним `package.json`, якщо потрібні залежності (щоб `node_modules` різних уроків не конфліктували).
- Капстоун-проєкти виносяться в `projects/`, а не в нумеровану секцію.
- Назви папок — `kebab-case`.

---

## 🌿 Гілкова стратегія

Використовується **проста однорівнева стратегія**: `main` + гілки уроків.

### `main` — захищена гілка
- Містить лише змерджений (готовий) код.
- **Прямий push у `main` заборонений** — тільки через Pull Request.
- Історія лінійна й чиста: кожен PR потрапляє в `main` **одним squash-комітом**.

### `lesson/*` — робочі гілки уроків
Формат назви:
```
lesson/<номер-секції>-<номер-уроку>-<коротка-назва>
```
Приклади:
```
lesson/01-02-css-fundamentals
lesson/02-03-functions
lesson/06-04-rest-api-crud
```
- Створюється з актуального `main`.
- Тут можна комітити скільки завгодно разів, без обмежень на якість повідомлень — все одно піде squash.
- Після завершення уроку — Pull Request у `main`.
- Після мерджу гілку видаляють.

### `projects/*` (опційно, для капстоунів)
```
project/01-<name>
```
Той самий флоу: гілка → PR → squash-merge у `main`.

---

## 🔁 Щоденний воркфлоу

```bash
# 1. Оновити main
git switch main
git pull origin main

# 2. Створити гілку уроку
git switch -c lesson/02-03-functions

# 3. Працювати, комітити скільки треба
git add .
git commit -m "wip: practice functions"
git commit -m "fix typo"

# 4. Запушити гілку
git push -u origin lesson/02-03-functions

# 5. Відкрити Pull Request lesson/02-03-functions → main на GitHub

# 6. Змерджити кнопкою "Squash and merge"
#    (заголовок PR стане єдиним комітом у main)

# 7. Прибрати локальну гілку після мерджу
git checkout main
git pull origin main
git branch -d lesson/02-03-functions
```

---

## ▶️ Як запускати практику (Node.js / npm)

Кожна папка уроку/проєкту, де є `package.json`, — самостійний модуль.

```bash
# Перейти в потрібний урок
cd 05-backend-nodejs/lesson-02-express-server

# Встановити залежності саме цього уроку
npm install

# Запустити
npm start
# або, якщо скрипта start немає:
node index.js
```

Для уроків без npm-залежностей (чистий HTML/CSS/JS з `01-html-css-basics`) — просто відкрити `index.html` у браузері або через розширення Live Server у VS Code.

---

## ✅ Чек-лист для нового уроку

- [ ] `git switch main && git pull`
- [ ] нова гілка `lesson/XX-YY-name`
- [ ] папка `XX-topic/lesson-YY-name/`
- [ ] код + (за потреби) власний `package.json`
- [ ] push → PR → squash-merge → видалити гілку
