import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.checkboxArea} onPress={() => onToggle(task.id)}>
        <View style={[styles.checkbox, task.completed && styles.checkboxChecked]} />
        <View>
          <Text style={[styles.title, task.completed && styles.titleCompleted]}>
            {task.title}
          </Text>
          {task.dueDate && (
            <Text style={styles.dueDate}>
              Due {new Date(task.dueDate).toLocaleDateString()}
            </Text>
          )}
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onDelete(task.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  checkboxArea: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#4f46e5",
  },
  checkboxChecked: {
    backgroundColor: "#4f46e5",
  },
  title: {
    fontSize: 16,
    color: "#1a1a1a",
  },
  titleCompleted: {
    textDecorationLine: "line-through",
    color: "#9a9a9a",
  },
  dueDate: {
    fontSize: 12,
    color: "#6b7280",
  },
  deleteText: {
    color: "#dc2626",
    fontSize: 14,
  },
});
