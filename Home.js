import React from 'react';
import { Image, ImageBackground, ScrollView, SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from './Data';

const photos = {
  desk: require('./images/study-desk.jpg'),
  code: require('./images/study-code.jpg'),
  worksheet: require('./images/study-worksheet.jpg'),
  notes: require('./images/study-notes.jpg'),
};

function getTaskPhoto(description) {
  const title = description.toLowerCase();

  if (title.includes('navigation') || title.includes('code') || title.includes('coding')) {
    return photos.code;
  }
  if (title.includes('worksheet') || title.includes('exercise')) {
    return photos.worksheet;
  }
  if (title.includes('notes') || title.includes('lecture')) {
    return photos.notes;
  }

  return photos.desk;
}

export default function Home({ navigation, tasks }) {
  const unfinished = tasks.filter((task) => task.status === 'Unfinished');
  const completed = tasks.filter((task) => task.status === 'Completed');
  const sections = [
    { key: 'unfinished', title: 'Unfinished', data: unfinished, style: styles.unfinishedHeader },
    { key: 'completed', title: 'Completed', data: completed, style: styles.completedHeader },
  ];

  function showSummary() {
    const unfinishedCount = unfinished.length;
    const completedCount = completed.length;
    const totalCount = unfinishedCount + completedCount;
    const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

    navigation.navigate('Summary', {
      unfinishedCount,
      completedCount,
      totalCount,
      percentage,
    });
  }

  function renderTask({ item, section }) {
    return (
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={`Edit ${item.description}, ${section.title}`}
        style={styles.taskRow}
        onPress={() => navigation.navigate('Edit', { taskId: item.id })}
      >
        <Image
          source={getTaskPhoto(item.description)}
          style={styles.taskPhoto}
          resizeMode="cover"
          accessible={false}
        />
        <Text style={styles.taskDescription}>{item.description}</Text>
        <Text style={styles.chevron} accessible={false}>›</Text>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.homeHeader}>
        <ImageBackground source={photos.desk} style={styles.hero} imageStyle={styles.heroImage} resizeMode="cover">
          <View style={styles.heroContent}>
            <Text accessibilityRole="header" style={styles.appTitle}>Study Task Manager</Text>
            <Text style={styles.subtitle}>Keep track of your coursework and revision.</Text>
          </View>
        </ImageBackground>
        <View style={styles.actionRow}>
          <TouchableOpacity
            accessibilityRole="button"
            style={[styles.primaryButton, styles.rowButton]}
            onPress={() => navigation.navigate('Add')}
          >
            <Text style={styles.primaryButtonText}>Add Task</Text>
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            style={[styles.secondaryButton, styles.rowButton]}
            onPress={showSummary}
          >
            <Text style={styles.secondaryButtonText}>Show Summary</Text>
          </TouchableOpacity>
        </View>
      </View>

      <SectionList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderTask}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <View style={[styles.sectionHeader, section.style]}>
            <Text accessibilityRole="header" style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionCount}>{section.data.length}</Text>
          </View>
        )}
        renderSectionFooter={({ section }) => (
          section.data.length === 0 ? <Text style={styles.emptyText}>No tasks in this section.</Text> : null
        )}
      />
    </SafeAreaView>
  );
}

export function Summary({ route }) {
  const { unfinishedCount, completedCount, totalCount, percentage } = route.params;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.pageContent}>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Completion</Text>
          <Text style={styles.totalValue}>{percentage}%</Text>
          <Text style={styles.totalLabel}>Total tasks: {totalCount}</Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, styles.unfinishedHeader]}>
            <Text style={styles.sectionTitle}>Unfinished</Text>
            <Text style={styles.summaryValue}>{unfinishedCount}</Text>
          </View>
          <View style={[styles.summaryCard, styles.completedHeader]}>
            <Text style={styles.sectionTitle}>Completed</Text>
            <Text style={styles.summaryValue}>{completedCount}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  homeHeader: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 560,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 7,
  },
  hero: {
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: colors.ink,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  heroContent: {
    minHeight: 150,
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 17,
    backgroundColor: 'rgba(13, 28, 48, 0.36)',
    zIndex: 1,
  },
  appTitle: {
    maxWidth: '75%',
    color: colors.white,
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '800',
  },
  subtitle: {
    maxWidth: '72%',
    color: '#EDF4FF',
    fontSize: 14,
    lineHeight: 19,
    marginTop: 5,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  rowButton: {
    flex: 1,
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
  secondaryButton: {
    minHeight: 50,
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  unfinishedHeader: {
    backgroundColor: colors.unfinished,
  },
  completedHeader: {
    backgroundColor: colors.completed,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  sectionCount: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
    gap: 11,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 7,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
  },
  taskPhoto: {
    width: 74,
    height: 58,
    borderRadius: 8,
    backgroundColor: colors.paper,
  },
  taskDescription: {
    flex: 1,
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
  },
  chevron: {
    color: colors.muted,
    fontSize: 24,
    lineHeight: 25,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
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
  totalCard: {
    minHeight: 147,
    justifyContent: 'center',
    backgroundColor: colors.ink,
    borderRadius: 15,
    padding: 19,
  },
  totalLabel: {
    color: '#E4EBF9',
    fontSize: 16,
    fontWeight: '600',
  },
  totalValue: {
    color: colors.white,
    fontSize: 48,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 14,
    padding: 15,
  },
  summaryValue: {
    color: colors.ink,
    fontSize: 34,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    marginTop: 6,
  },
});
