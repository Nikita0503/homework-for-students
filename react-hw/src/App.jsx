// Виконав: Сподар Юліан, група КН-21д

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
import './App.css';

function App() {
  const [task, setTask] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Помилка при завантаженні даних');
        }
        return response.json();
      })
      .then((data) => {
        setTask(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
  
  return (
    <div className='container'>
      <h1>React Homework</h1>
      
      {loading && <p>Завантаження...</p>}
      
      {error && <p style={{ color: 'red' }}>Помилка: {error}</p>}
      
      {task && (
        <div className='task-card'>
          <h3>Завдання #{task.id}</h3>
          <p><strong>Назва:</strong> {task.title}</p>
          <p><strong>Статус:</strong> {task.completed ? '✅ Виконано' : '⏳ Не виконано'}</p>
        </div>
      )}
    </div>
  );
}

export default App;