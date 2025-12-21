/*
Отримання та відображення завдання з API:
Редагувати App компонент, 
який виконує запит до API https://jsonplaceholder.typicode.com/todos/1
і відображає дані завдання.

Вимоги:
- Використати useEffect для виконання запиту при першому рендері компонента.
- Створити три стани за допомогою useState:
    - task — для збереження отриманого завдання;
    - error — для обробки помилок при запиті;
    - loading — для індикації завантаження даних.
- Відобразити:
    - повідомлення про завантаження, коли loading === true;
    - повідомлення про помилку, якщо error не порожній;
    - інформацію про завдання, коли task успішно отриманий.
- Використати fetch для запиту до API.
*/
import { useState, useEffect } from 'react';

function App() {
  // 1. Створюємо три стани (states)
  const [task, setTask] = useState(null);      // Тут буде жити наше завдання
  const [loading, setLoading] = useState(true); // Прапорець: чи вантажиться ще?
  const [error, setError] = useState(null);     // Тут буде текст помилки, якщо щось піде не так

  // 2. useEffect запускається один раз при старті (завдяки порожнім дужкам [])
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1') // Робимо запит
      .then((response) => {
        if (!response.ok) {
          throw new Error('Помилка завантаження'); // Якщо сервер відповів помилкою
        }
        return response.json(); // Перетворюємо відповідь у JSON
      })
      .then((data) => {
        setTask(data);          // Зберігаємо дані
        setLoading(false);      // Вимикаємо "завантаження"
      })
      .catch((err) => {
        setError(err.message);  // Зберігаємо текст помилки
        setLoading(false);      // Вимикаємо "завантаження"
      });
  }, []);

  // 3. Відображення (Render)
  
  // Якщо ще вантажиться — показуємо напис
  if (loading) {
    return <div style={{ padding: 20 }}>Завантаження...</div>;
  }

  // Якщо сталася помилка — показуємо її
  if (error) {
    return <div style={{ padding: 20, color: 'red' }}>Помилка: {error}</div>;
  }

  // Якщо все добре — показуємо завдання
  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Todo Item (ID: {task.id})</h1>
      <p><strong>Заголовок:</strong> {task.title}</p>
      <p>
        <strong>Статус: </strong> 
        {task.completed ? '✅ Виконано' : '❌ Не виконано'}
      </p>
    </div>
  );
}

export default App;