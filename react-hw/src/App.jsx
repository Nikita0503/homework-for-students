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

import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTask() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Помилка HTTP: ${response.status}`);
        }

        const data = await response.json();
        setTask(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Не вдалося завантажити завдання');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchTask();

    return () => controller.abort();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1>React Homework</h1>

        {loading && <p className="status">Завантаження завдання...</p>}

        {!loading && error && <p className="error">Помилка: {error}</p>}

        {!loading && !error && task && (
          <div className="task-details">
            <p><strong>ID:</strong> {task.id}</p>
            <p><strong>User ID:</strong> {task.userId}</p>
            <p><strong>Назва:</strong> {task.title}</p>
            <p>
              <strong>Статус:</strong>{' '}
              <span className={task.completed ? 'badge done' : 'badge pending'}>
                {task.completed ? 'Виконано' : 'Не виконано'}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
