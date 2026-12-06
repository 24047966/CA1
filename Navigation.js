import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Home, { Summary } from './Home';
import Add from './Add';
import Edit from './Edit';
import { colors, initialTasks, storageKey } from './Data';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  const [tasks, setTasks] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const saving = useRef(false);

  const loadTasks = useCallback(async () => {
    setLoadFailed(false);

    try {
      const saved = await AsyncStorage.getItem(storageKey);
      const restored = saved === null ? initialTasks : JSON.parse(saved);

      if (!Array.isArray(restored)) {
        throw new Error('Saved tasks must be a list.');
      }

      setTasks(restored);
    } catch {
      setLoadFailed(true);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  async function saveTasks(nextTasks) {
    if (saving.current) {
      throw new Error('A save is already in progress.');
    }

    saving.current = true;

    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(nextTasks));
      setTasks(nextTasks);
    } finally {
      saving.current = false;
    }
  }

  if (tasks === null) {
    return (
      <View style={[styles.screen, styles.centered]}>
        {loadFailed ? (
          <>
            <Text style={styles.bodyText}>Could not load your tasks.</Text>
            <TouchableOpacity
              accessibilityRole="button"
              style={styles.primaryButton}
              onPress={loadTasks}
            >
              <Text style={styles.primaryButtonText}>Try again</Text>
            </TouchableOpacity>
          </>
        ) : (
          <ActivityIndicator color={colors.ink} accessibilityLabel="Loading tasks" />
        )}
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.paper },
          headerTintColor: colors.ink,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.paper },
        }}
      >
        <Stack.Screen name="Home" options={{ headerShown: false, title: 'Study Task Manager' }}>
          {(props) => <Home {...props} tasks={tasks} />}
        </Stack.Screen>
        <Stack.Screen name="Add" options={{ title: 'Add Task' }}>
          {(props) => <Add {...props} tasks={tasks} saveTasks={saveTasks} />}
        </Stack.Screen>
        <Stack.Screen name="Edit" options={{ title: 'Edit Task' }}>
          {(props) => <Edit {...props} tasks={tasks} saveTasks={saveTasks} />}
        </Stack.Screen>
        <Stack.Screen name="Summary" component={Summary} options={{ title: 'Task Summary' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 14,
    padding: 22,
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
  bodyText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
});
