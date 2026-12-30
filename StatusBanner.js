import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';

export default function StatusBanner({ status, message, onRetry }) {
  if (status === 'loading') {
    return (
      <View style={styles.box}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>{message || 'Đang tải danh sách khóa học...'}</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={[styles.box, styles.errorBox]}>
        <Text style={styles.errorTitle}>Không thể tải dữ liệu</Text>
        <Text style={styles.errorText}>{message}</Text>
        {typeof onRetry === 'function' && (
          <TouchableOpacity style={styles.retryBtn} onPress={onRetry} activeOpacity={0.8}>
            <Text style={styles.retryText}>Tải lại</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  box: {
    margin: 16,
    padding: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  errorBox: {
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: '#374151',
  },
  errorTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#991B1B',
    marginBottom: 6,
  },
  errorText: {
    fontSize: 14,
    color: '#7F1D1D',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  retryBtn: {
    backgroundColor: '#DC2626',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});