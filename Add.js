import React, { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from './Data';

export default function Add({ navigation, tasks, saveTasks }) {
  function addTask(values) {
    const largestId = tasks.reduce((highest, task) => Math.max(highest, task.id), 0);
    const newTask = { id: largestId + 1, ...values };

    return saveTasks([...tasks, newTask]);
  }

  return (
    <TaskForm navigation={navigation} actionLabel="Add Task" onSave={addTask} />
  );
}

export function TaskForm({ task, actionLabel, navigation, onSave, children }) {
  const [description, setDescription] = useState(task?.description ?? '');
  const [status, setStatus] = useState(task?.status ?? 'Unfinished');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit() {
    const cleanDescription = description.trim();

    if (!cleanDescription) {
      setError('Enter a task description.');
      return;
    }

    Keyboard.dismiss();
    setError('');
    setSaving(true);

    try {
      await onSave({ description: cleanDescription, status });

      if (navigation.isFocused()) {
        navigation.goBack();
      }
    } catch {
      setError('Could not save the task. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.pageContent} keyboardShouldPersistTaps="handled">
          <View style={styles.formCard}>
            <Text style={styles.label}>Task description</Text>
            <TextInput
              accessibilityLabel="Task description"
              style={styles.input}
              value={description}
              onChangeText={setDescription}
              placeholder="e.g. Review the SectionList lesson"
              placeholderTextColor={colors.muted}
              multiline
              maxLength={120}
            />

            <Text style={styles.label}>Status</Text>
            <View style={styles.pickerBox}>
              <Picker
                accessibilityLabel="Status"
                selectedValue={status}
                onValueChange={setStatus}
                style={styles.picker}
              >
                <Picker.Item label="Unfinished" value="Unfinished" />
                <Picker.Item label="Completed" value="Completed" />
              </Picker>
            </View>

            {error ? <Text accessibilityRole="alert" style={styles.errorText}>{error}</Text> : null}
          </View>

          <TouchableOpacity
            accessibilityRole="button"
            disabled={saving}
            style={[styles.primaryButton, saving && styles.disabledButton]}
            onPress={submit}
          >
            <Text style={styles.primaryButtonText}>{saving ? 'Saving…' : actionLabel}</Text>
          </TouchableOpacity>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  primaryButton: {
    minHeight: 50,
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  pageContent: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 560,
    gap: 14,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 28,
  },
  formCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    gap: 8,
  },
  label: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  input: {
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 9,
    minHeight: 82,
    textAlignVertical: 'top',
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.ink,
  },
  pickerBox: {
    justifyContent: 'center',
    minHeight: 50,
    backgroundColor: colors.paper,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  picker: {
    color: colors.ink,
    backgroundColor: colors.paper,
    ...Platform.select({
      web: { width: '100%', minHeight: 48, fontSize: 16, paddingHorizontal: 12, borderWidth: 0 },
      default: {},
    }),
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
  },
});
