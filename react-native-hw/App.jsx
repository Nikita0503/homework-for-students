/*
Динамічне отримання та відображення списку завдань:
Напишіть код прямо у Expo Snack (https://snack.expo.dev/) 
та після перевірки вставте результат у ваш поточний файл.

Вимоги:
- Використати React Native компоненти:
    - TextInput для введення числа — кількості завдань для запиту;
    - Button для виконання запиту;
    - FlatList для відображення списку завдань.
- Керувати станом за допомогою useState та useEffect:
    - tasks — масив отриманих завдань;
    - error — для обробки помилок.
    - loading — для індикації завантаження;
- При натисканні кнопки робити запит на API https://jsonplaceholder.typicode.com/todos?_limit=<число з TextInput> та оновлювати список tasks.
  Приклад запиту: якщо у TextInput введено 5, URL буде https://jsonplaceholder.typicode.com/todos?_limit=5
- Відобразити:
    - повідомлення про завантаження, коли loading === true;
    - повідомлення про помилку, якщо error не порожній;
    - список завдань через FlatList, показуючи title кожного елемента.
*/
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, ActivityIndicator, SafeAreaView } from 'react-native';

export default function App() {
  // 1. Стан для поля вводу (скільки завдань завантажити)
  const [limit, setLimit] = useState('');
  
  // 2. Стан для даних, завантаження та помилок
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 3. Функція завантаження даних
  const fetchTasks = () => {
    if (!limit) return; // Якщо нічого не ввели — не робимо запит

    setLoading(true);   // Вмикаємо крутилку
    setError(null);     // Очищаємо старі помилки

    fetch(`https://jsonplaceholder.typicode.com/todos?_limit=${limit}`)
      .then((response) => {
        if (!response.ok) throw new Error('Помилка завантаження');
        return response.json();
      })
      .then((data) => {
        setTasks(data);     // Зберігаємо отримані завдання
      })
      .catch((err) => {
        setError(err.message); // Якщо біда — пишемо помилку
      })
      .finally(() => {
        setLoading(false);  // Вимикаємо крутилку в будь-якому випадку
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>Пошук завдань</Text>
        
        {/* Поле для вводу числа */}
        <TextInput
          style={styles.input}
          placeholder="Введіть кількість (напр. 5)"
          keyboardType="numeric"
          value={limit}
          onChangeText={setLimit}
        />

        {/* Кнопка запуску */}
        <Button title="Завантажити завдання" onPress={fetchTasks} />

        {/* Логіка відображення різних станів */}
        {loading && (
          <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 20 }} />
        )}

        {error && (
          <Text style={styles.error}>Помилка: {error}</Text>
        )}

        {/* Список завдань */}
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          style={styles.list}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.title}>• {item.title}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

// Стилі (щоб було гарно)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40, // Відступ зверху для мобілок
  },
  content: {
    padding: 20,
    flex: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
  list: {
    marginTop: 20,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 16,
  },
});