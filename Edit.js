import React, { useState } from 'react';
import { Keyboard, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TaskForm } from './Add';
import { colors } from './Data';

export default function Edit({ navigation, route, tasks, saveTasks }) {
  const { taskId } = route.params;
  const task = tasks.find((item) => item.id === taskId);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  function editTask(values) {
    const updatedTasks = tasks.map((item) => (
      item.id === taskId ? { ...item, ...values } : item
    ));

    return saveTasks(updatedTasks);
  }

  async function deleteTask() {
    setDeleteError('');
    setDeleting(true);

    try {
      const remainingTasks = tasks.filter((item) => item.id !== taskId);
      await saveTasks(remainingTasks);
      setConfirming(false);

      if (navigation.isFocused()) {
        navigation.goBack();
      }
    } catch {
      setDeleteError('Could not delete the task. Please try again.');
    } finally {
      setDeleting(false);
    }
  }

  function closeConfirmation() {
    if (!deleting) {
      setConfirming(false);
    }
  }

  if (!task) {
    return (
      <View style={[styles.screen, styles.centered]}>
        <Text style={styles.bodyText}>This task has been removed.</Text>
      </View>
    );
  }

  return (
    <TaskForm task={task} navigation={navigation} actionLabel="Save Changes" onSave={editTask}>
      <TouchableOpacity
        accessibilityRole="button"
        style={styles.deleteButton}
        onPress={() => {
          Keyboard.dismiss();
          setDeleteError('');
          setConfirming(true);
        }}
      >
        <Text style={styles.deleteButtonText}>Delete Task</Text>
      </TouchableOpacity>

      <Modal
        visible={confirming}
        transparent
        animationType="fade"
        onRequestClose={closeConfirmation}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} accessibilityViewIsModal>
            <Text accessibilityRole="header" style={styles.modalTitle}>Delete this task?</Text>
            <Text style={styles.bodyText}>{task.description} will be removed from the list.</Text>
            {deleteError ? (
              <Text accessibilityRole="alert" style={styles.errorText}>{deleteError}</Text>
            ) : null}
            <View style={styles.actionRow}>
              <TouchableOpacity
                accessibilityRole="button"
                style={[styles.secondaryButton, styles.rowButton]}
                disabled={deleting}
                onPress={closeConfirmation}
              >
                <Text style={styles.secondaryButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                style={[styles.confirmDeleteButton, styles.rowButton, deleting && styles.disabledButton]}
                disabled={deleting}
                onPress={deleteTask}
              >
                <Text style={styles.confirmDeleteText}>{deleting ? 'Deleting…' : 'Delete'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </TaskForm>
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
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 19,
  },
  rowButton: {
    flex: 1,
  },
  secondaryButton: {
    minHeight: 50,
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  bodyText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
  },
  deleteButton: {
    minHeight: 48,
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E3B8B8',
    borderRadius: 12,
    backgroundColor: colors.dangerTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
    backgroundColor: 'rgba(18, 31, 52, 0.58)',
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    padding: 20,
    gap: 7,
    borderRadius: 16,
    backgroundColor: colors.white,
  },
  modalTitle: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: '700',
  },
  confirmDeleteButton: {
    minHeight: 50,
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmDeleteText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});
