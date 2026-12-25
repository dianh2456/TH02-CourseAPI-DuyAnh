import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const colors = {
  'Lập trình': '#4F46E5',
  'Thiết kế': '#DB2777',
  'Công nghệ': '#0891B2',
};

export default function CourseCard({ course, onPress }) {
  const color = colors[course.category] || '#4F46E5';

  return (
    <Pressable
      onPress={() => onPress(course)}
      style={({ pressed }) => [
        styles.card,
        pressed && { opacity: 0.75 },
      ]}
    >
      <View style={[styles.cover, { backgroundColor: color }]}>
        <View style={styles.circle} />
        <Text style={styles.icon}>{course.icon}</Text>
        <Text style={styles.level}>{course.level}</Text>
      </View>

      <View style={styles.body}>
        <Text style={[styles.category, { color }]}>
          {course.category}
        </Text>

        <Text style={styles.title}>{course.title}</Text>

        <Text style={styles.description} numberOfLines={2}>
          {course.description}
        </Text>

        <View style={styles.line} />

        <View style={styles.footer}>
          <Text style={styles.meta}>{course.lessons} bài học</Text>
          <Text style={styles.meta}>{course.duration}</Text>
        </View>

        <View style={[styles.button, { backgroundColor: color }]}>
          <Text style={styles.buttonText}>Xem khóa học →</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cover: {
    height: 125,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  circle: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.15)',
    right: -45,
    top: -40,
  },
  icon: {
    fontSize: 55,
  },
  level: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.25)',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    padding: 6,
    borderRadius: 7,
  },
  body: {
    padding: 12,
  },
  category: {
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 7,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '900',
    color: '#172554',
    minHeight: 44,
  },
  description: {
    fontSize: 12,
    lineHeight: 18,
    color: '#64748B',
    marginTop: 6,
    minHeight: 36,
  },
  line: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 4,
  },
  meta: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  button: {
    borderRadius: 10,
    paddingVertical: 11,
    marginTop: 13,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
});