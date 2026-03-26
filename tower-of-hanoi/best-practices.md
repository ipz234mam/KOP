# 5 Найкращих практик React, використаних у проекті "Ханойські башти"

## 1. Глобальний стейт-менеджмент із Zustand (замість Prop Drilling)

**Файл:** `src/store/useGameStore.js`

**Опис:** Замість передачі props через кілька рівнів компонентів (т.зв. "prop drilling"), ми використовуємо Zustand — легковагий стейт-менеджер. Кожен компонент отримує лише ті частини стану, які йому потрібні, через селектори.

**Приклад у коді:**
```javascript
// Компонент підписується тільки на потрібну частину стану
const settings = useGameStore((s) => s.settings);
const setSettings = useGameStore((s) => s.setSettings);
```

**Переваги:**
- Уникнення зайвих ре-рендерів (компонент оновлюється лише коли змінюється обрана частина стану)
- Централізоване зберігання стану з localStorage persistence
- Відсутність необхідності в Provider/Context обгортках

---

## 2. CSS Modules для ізоляції стилів

**Файли:** `src/styles/*.module.css`

**Опис:** Використовуємо CSS Modules для стилізації компонентів. Це забезпечує ізоляцію класів — кожен клас автоматично отримує унікальний хеш, що унеможливлює колізії імен між різними компонентами.

**Приклад у коді:**
```javascript
import styles from '../styles/GamePage.module.css';

<div className={styles.gamePage}>
  <h1 className={styles.title}>...</h1>
</div>
```

**Переваги:**
- Автоматична ізоляція стилів (немає глобальних конфліктів)
- Стилі імпортуються як JavaScript-об'єкт — IDE підтримує автодоповнення
- Не потрібно зовнішніх бібліотек (вбудована підтримка Vite)

---

## 3. React Router з динамічними маршрутами

**Файл:** `src/App.jsx`

**Опис:** Використовуємо `react-router-dom` з динамічним параметром `:userId`, що дозволяє кожному гравцю мати унікальну URL-адресу. Це забезпечує правильну роботу кнопки "Назад" у браузері та можливість поділитися посиланням.

**Приклад у коді:**
```javascript
<Route path="/user/:userId/settings" element={<SettingsPage />} />
<Route path="/user/:userId/game" element={<GamePage />} />
<Route path="/user/:userId/results" element={<ResultsPage />} />
```

**Переваги:**
- SPA-навігація без перезавантаження сторінки
- Підтримка динамічних параметрів (userId)
- Працює кнопка "Назад" і "Вперед" у браузері
- Можливість використання `useNavigate()` та `useParams()`

---

## 4. Валідація форм з react-hook-form + yup

**Файл:** `src/components/SettingsPage.jsx`

**Опис:** Використовуємо `react-hook-form` для ефективного управління станом форми у поєднанні з бібліотекою `yup` для декларативної валідації. Це забезпечує мінімальну кількість ре-рендерів та зручне визначення правил валідації через схему.

**Приклад у коді:**
```javascript
const schema = yup.object().shape({
  diskCount: yup.number().min(3, 'Мінімум 3 диски').max(7, 'Максимум 7 дисків').required(),
  timed: yup.boolean().default(false),
});

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: yupResolver(schema),
});
```

**Переваги:**
- Неконтрольовані компоненти (менше ре-рендерів)
- Декларативна валідація через yup-схему
- Автоматичне відображення помилок
- Легке розширення правил валідації

---

## 5. React Portals для модальних вікон

**Файл:** `src/components/CompletionModal.jsx`, `src/components/LossModal.jsx`

**Опис:** Використовуємо `ReactDOM.createPortal()` для рендерингу модальних вікон поза основним DOM-деревом React. Це дозволяє модальному вікну відображатися поверх усіх елементів, незалежно від CSS `overflow` або `z-index` батьківських елементів.

**Приклад у коді:**
```javascript
const containerRef = useRef(null);
if (!containerRef.current) containerRef.current = document.createElement('div');

useEffect(() => {
  document.body.appendChild(containerRef.current);
  return () => containerRef.current.remove();
}, []);

return ReactDOM.createPortal(<ModalContent />, containerRef.current);
```

**Переваги:**
- Модальне вікно не залежить від CSS-контексту батьківського компонента
- Правильна робота `z-index` та `position: fixed`
- Доступність: `role="dialog"` і `aria-modal="true"` для screen readers
- Очищення DOM-вузла при розмонтуванні компонента (запобігає витокам пам'яті)
