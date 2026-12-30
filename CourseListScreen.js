import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, RefreshControl } from 'react-native';
import { fetchCourses } from '../api/coursesApi';
import CourseCard from '../components/CourseCard';
import FilterBar from '../components/FilterBar';
import StatusBanner from '../components/StatusBanner';

export default function CourseListScreen() {
  const [courses, setCourses] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const loadCourses = useCallback(async () => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const items = await fetchCourses();
      setCourses(items);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.message || 'Đã xảy ra lỗi không xác định.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const categories = useMemo(() => {
    const set = new Set(courses.map((c) => c.category).filter(Boolean));
    return ['all', ...Array.from(set)];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return courses.filter((course) => {
      const matchCategory =
        selectedCategory === 'all' || course.category === selectedCategory;

      const matchQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q);

      return matchCategory && matchQuery;
    });
  }, [courses, searchQuery, selectedCategory]);

  return (
    <View style={styles.container}>
      <FilterBar
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {status === 'loading' && courses.length === 0 ? (
        <StatusBanner status="loading" />
      ) : status === 'error' && courses.length === 0 ? (
        <StatusBanner
          status="error"
          message={errorMessage}
          onRetry={loadCourses}
        />
      ) : (
        <FlatList
          data={filteredCourses}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={status === 'loading'}
              onRefresh={loadCourses}
            />
          }
          ListHeaderComponent={
            status === 'error' ? (
              <StatusBanner
                status="error"
                message={errorMessage}
                onRetry={loadCourses}
              />
            ) : (
              <Text style={styles.summary}>
                Hiển thị {filteredCourses.length} / {courses.length} khóa học
              </Text>
            )
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Không có khóa học phù hợp với từ khóa hoặc bộ lọc.
            </Text>
          }
          renderItem={({ item }) => <CourseCard course={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  summary: {
    fontSize: 13,
    color: '#4B5563',
    marginBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 40,
    fontSize: 15,
  },
});