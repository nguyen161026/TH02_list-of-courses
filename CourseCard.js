import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.category}>{course.category}</Text>
        <Text style={styles.rating}>★ {course.rating}</Text>
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {course.title}
      </Text>

      <Text style={styles.instructor}>Giảng viên: {course.instructor}</Text>

      <Text style={styles.description} numberOfLines={2}>
        {course.description}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.meta}>
          {course.level} • {course.durationHours} giờ
        </Text>
        <Text style={styles.price}>${course.price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
    textTransform: 'uppercase',
  },
  rating: {
    fontSize: 13,
    fontWeight: '700',
    color: '#D97706',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  instructor: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 10,
  },
  meta: {
    fontSize: 13,
    color: '#4B5563',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#059669',
  },
});