import React, { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, StyleSheet, SafeAreaView } from "react-native";
import { v4 as uuidv4 } from "uuid";
import { Task } from "../types";
import { loadTasks, saveTasks } from "../storage/taskStorage";
import TaskInput from "../components/TaskInput";
import TaskItem from "../components/TaskItem";

export default function TodoListScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadTasks().then((stored) => {
      console.log("[TodoListScreen] loaded tasks", stored);
      setTasks(stored);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      saveTasks(tasks);
    }
  }, [tasks, loaded]);

  const handleAdd = useCallback((title: string) => {
    const newTask: Task = {
      id: uuidv4(),
      title,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const handleToggle = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const handleDelete = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Tasks</Text>
      <TaskInput onAdd={handleAdd} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={handleToggle} onDelete={handleDelete} />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet. Add one above.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },
  emptyText: {
    textAlign: "center",
    color: "#9a9a9a",
    marginTop: 32,
  },
});
