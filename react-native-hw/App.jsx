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
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [limit, setLimit] = useState('5');
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // Кожне натискання кнопки створює новий об'єкт запиту,
  // тому useEffect спрацьовує навіть якщо число не змінилось.
  const [request, setRequest] = useState(null);

  useEffect(() => {
    if (request === null) return;

    setLoading(true);
    setError('');

    fetch(`https://jsonplaceholder.typicode.com/todos?_limit=${request.limit}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setTasks(data))
      .catch((err) => {
        setTasks([]);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [request]);

  const handleFetch = () => {
    const count = parseInt(limit, 10);
    if (isNaN(count) || count <= 0) {
      setError('Введіть додатне число');
      setTasks([]);
      return;
    }
    setRequest({ limit: count });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Список завдань</Text>

      <TextInput
        style={styles.input}
        value={limit}
        onChangeText={setLimit}
        keyboardType="numeric"
        placeholder="Кількість завдань"
      />

      <Button title="Отримати завдання" onPress={handleFetch} disabled={loading} />

      {loading && (
        <View style={styles.status}>
          <ActivityIndicator size="small" />
          <Text>Завантаження...</Text>
        </View>
      )}

      {error ? <Text style={styles.error}>Помилка: {error}</Text> : null}

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.id}. {item.title}</Text>
          </View>
        )}
        ListEmptyComponent={
          !loading && !error ? <Text style={styles.empty}>Список порожній</Text> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 12,
  },
  error: {
    color: 'red',
    marginVertical: 12,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  empty: {
    marginTop: 12,
    color: '#888',
  },
});
