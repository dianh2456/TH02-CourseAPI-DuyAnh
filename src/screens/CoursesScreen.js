import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Modal,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

import CourseCard from '../components/CourseCard';
import useCourses from '../hooks/useCourses';

const categories = ['Tất cả', 'Lập trình', 'Thiết kế', 'Công nghệ'];

export default function CoursesScreen() {
  const { courses, loading, refreshing, error, loadCourses } = useCourses();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [selected, setSelected] = useState(null);

  const { width } = useWindowDimensions();
  const columns = width >= 350 ? 2 : 1;
  const busy = loading || refreshing;

  const filtered = courses.filter(item => {
    const keyword = search.trim().toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Tất cả' || item.category === category;

    return matchesSearch && matchesCategory;
  });

  function renderState() {
    if (loading) {
      return (
        <View style={styles.state}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.stateTitle}>Đang tải khóa học...</Text>
          <Text style={styles.muted}>Đang đọc dữ liệu JSON từ API.</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={[styles.state, styles.errorBox]}>
          <Text style={styles.bigIcon}>⚠️</Text>
          <Text style={styles.stateTitle}>Không thể tải dữ liệu</Text>
          <Text style={styles.stateDescription}>{error}</Text>

          <Pressable style={styles.primary} onPress={() => loadCourses()}>
            <Text style={styles.primaryText}>↻ Thử lại</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <View style={styles.state}>
        <Text style={styles.bigIcon}>🔍</Text>
        <Text style={styles.stateTitle}>Không tìm thấy khóa học</Text>
        <Text style={styles.stateDescription}>Hãy thử từ khóa khác.</Text>

        <Pressable
          style={styles.primary}
          onPress={() => {
            setSearch('');
            setCategory('Tất cả');
          }}
        >
          <Text style={styles.primaryText}>Xóa bộ lọc</Text>
        </Pressable>
      </View>
    );
  }

  const header = (
    <View>
      <View style={styles.top}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>D</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>DUY LEARN</Text>
          <Text style={styles.tagline}>HỌC TẬP KHÔNG GIỚI HẠN</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>DA</Text>
        </View>
      </View>

      <Text style={styles.hello}>Xin chào, Duy Anh!</Text>
      <Text style={styles.muted}>Hôm nay bạn muốn học gì?</Text>

      <View style={styles.hero}>
        <View style={styles.heroCircle} />

        <Text style={styles.heroLabel}>HÀNH TRÌNH TRI THỨC</Text>

        <Text style={styles.heroTitle}>
          Học mỗi ngày,{'\n'}tiến xa hơn.
        </Text>

        <Text style={styles.heroDescription}>
          Khám phá kiến thức mới và phát triển kỹ năng của bạn.
        </Text>

        <Text style={styles.heroIcon}>🎓</Text>

        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>✦ Khóa học trực tuyến</Text>
        </View>
      </View>

      <View style={styles.stats}>
        {[
          [courses.length, 'Khóa học'],
          [3, 'Danh mục'],
          ['API', 'Trực tuyến'],
        ].map(([value, label]) => (
          <View key={label} style={styles.stat}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.search}>
        <Text style={styles.searchIcon}>⌕</Text>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm kiếm khóa học..."
          placeholderTextColor="#94A3B8"
          style={styles.input}
        />

        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')}>
            <Text style={styles.searchIcon}>×</Text>
          </Pressable>
        )}
      </View>

      <Text style={styles.sectionTitle}>Danh mục học tập</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {categories.map(item => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.filter,
              category === item && styles.activeFilter,
            ]}
          >
            <Text style={[
              styles.filterText,
              category === item && { color: '#FFFFFF' },
            ]}>
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.sectionRow}>
        <View>
          <Text style={styles.sectionTitle}>Khóa học nổi bật</Text>
          <Text style={styles.muted}>
            {loading || error ? 0 : filtered.length} kết quả
          </Text>
        </View>

        <Pressable
          disabled={busy}
          style={styles.reload}
          onPress={() => loadCourses()}
        >
          <Text style={styles.reloadText}>↻ Tải lại</Text>
        </Pressable>
      </View>

      {!busy && !error && (
        <View style={styles.success}>
          <Text style={styles.successText}>● Kết nối API thành công</Text>
        </View>
      )}

      <Text style={styles.demoNote}>
        Danh mục và tên khóa học là dữ liệu minh họa được ánh xạ từ API kiểm thử.
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        key={'columns-' + columns}
        data={loading || error ? [] : filtered}
        numColumns={columns}
        keyExtractor={item => String(item.id)}
        ListHeaderComponent={header}
        ListEmptyComponent={renderState}
        columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadCourses(true)}
            tintColor="#4F46E5"
            colors={['#4F46E5']}
          />
        }
        renderItem={({ item }) => (
          <CourseCard course={item} onPress={setSelected} />
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.sectionTitle}>Kiểm thử REST API</Text>
            <Text style={styles.stateDescription}>
              Tắt Wi-Fi và dữ liệu di động rồi nhấn Tải lại để kiểm tra mất mạng.
            </Text>

            <Pressable
              disabled={busy}
              style={styles.testButton}
              onPress={() => loadCourses(false, true)}
            >
              <Text style={styles.testText}>Kiểm thử lỗi HTTP 404</Text>
            </Pressable>

            <Text style={styles.footerBrand}>DUY LEARN</Text>
            <Text style={styles.muted}>Nguyễn Lê Duy Anh</Text>
            <Text style={styles.muted}>TH02 · React Native · REST API</Text>
          </View>
        }
      />

      <Modal
        visible={selected !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.overlay}>
          {selected && (
            <View style={styles.modal}>
              <View style={styles.sectionRow}>
                <Text style={styles.sectionTitle}>Chi tiết khóa học</Text>

                <Pressable onPress={() => setSelected(null)}>
                  <Text style={styles.searchIcon}>×</Text>
                </Pressable>
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.detailCover}>
                  <Text style={{ fontSize: 85 }}>{selected.icon}</Text>
                </View>

                <Text style={styles.detailCategory}>
                  {selected.category} · {selected.level}
                </Text>

                <Text style={styles.detailTitle}>{selected.title}</Text>

                <Text style={styles.muted}>
                  {selected.lessons} bài học · {selected.duration}
                </Text>

                <Text style={styles.detailDescription}>
                  {selected.description}
                </Text>

                <Text style={styles.sectionTitle}>Nội dung học tập</Text>

                {[
                  '01. Giới thiệu tổng quan',
                  '02. Kiến thức nền tảng',
                  '03. Hướng dẫn thực hành',
                  '04. Bài tập vận dụng',
                ].map(item => (
                  <View key={item} style={styles.lesson}>
                    <Text style={styles.lessonText}>{item}</Text>
                  </View>
                ))}

                <Text style={styles.sectionTitle}>Dữ liệu JSON gốc</Text>

                <View style={styles.jsonBox}>
                  <Text selectable style={styles.jsonText}>
                    {JSON.stringify({
                      id: selected.id,
                      userId: selected.userId,
                      title: selected.apiTitle,
                      body: selected.apiBody,
                    }, null, 2)}
                  </Text>
                </View>

                <Pressable
                  style={styles.primary}
                  onPress={() => setSelected(null)}
                >
                  <Text style={styles.primaryText}>Quay lại danh sách</Text>
                </Pressable>
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 17,
    paddingBottom: 35,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 24,
  },
  logo: {
    width: 49,
    height: 49,
    backgroundColor: '#4F46E5',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: '900',
  },
  brand: {
    fontSize: 22,
    color: '#172554',
    fontWeight: '900',
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 8,
    fontWeight: '800',
    color: '#64748B',
    marginTop: 3,
  },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#E0E7FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#4338CA',
    fontWeight: '900',
  },
  hello: {
    fontSize: 27,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 6,
  },
  muted: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
  },
  hero: {
    marginTop: 19,
    backgroundColor: '#312E81',
    borderRadius: 26,
    padding: 22,
    overflow: 'hidden',
  },
  heroCircle: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    right: -100,
    top: -50,
    backgroundColor: '#4338CA',
  },
  heroLabel: {
    color: '#C7D2FE',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '900',
    marginVertical: 12,
  },
  heroDescription: {
    color: '#C7D2FE',
    fontSize: 13,
    lineHeight: 20,
    maxWidth: '72%',
  },
  heroIcon: {
    position: 'absolute',
    right: 15,
    bottom: 22,
    fontSize: 60,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 10,
    marginTop: 17,
  },
  heroBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#4338CA',
  },
  stats: {
    flexDirection: 'row',
    gap: 9,
    marginVertical: 18,
  },
  stat: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 18,
  },
  statValue: {
    fontSize: 25,
    color: '#4F46E5',
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
  },
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 23,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  searchIcon: {
    fontSize: 28,
    color: '#4F46E5',
    padding: 5,
  },
  input: {
    flex: 1,
    height: 53,
    fontSize: 15,
    color: '#0F172A',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#172554',
  },
  filters: {
    gap: 8,
    paddingVertical: 15,
  },
  filter: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 13,
  },
  activeFilter: {
    backgroundColor: '#4F46E5',
  },
  filterText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '700',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginVertical: 13,
  },
  reload: {
    backgroundColor: '#E0E7FF',
    padding: 12,
    borderRadius: 12,
  },
  reloadText: {
    color: '#4338CA',
    fontWeight: '800',
  },
  success: {
    backgroundColor: '#DCFCE7',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  successText: {
    color: '#166534',
    fontSize: 12,
    fontWeight: '800',
  },
  demoNote: {
    color: '#64748B',
    fontSize: 11,
    lineHeight: 17,
    marginBottom: 15,
  },
  state: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 22,
    alignItems: 'center',
    marginVertical: 10,
  },
  errorBox: {
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
  },
  bigIcon: {
    fontSize: 45,
  },
  stateTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#172554',
    marginVertical: 13,
    textAlign: 'center',
  },
  stateDescription: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginVertical: 8,
  },
  primary: {
    backgroundColor: '#4F46E5',
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 15,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 15,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 15,
  },
  testButton: {
    backgroundColor: '#FEE2E2',
    padding: 14,
    borderRadius: 12,
    marginVertical: 10,
  },
  testText: {
    color: '#B91C1C',
    fontWeight: '800',
  },
  footerBrand: {
    color: '#4F46E5',
    fontWeight: '900',
    fontSize: 21,
    marginTop: 20,
    marginBottom: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.65)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    maxHeight: '92%',
    padding: 22,
    paddingBottom: 35,
  },
  detailCover: {
    backgroundColor: '#E0E7FF',
    borderRadius: 22,
    height: 175,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailCategory: {
    color: '#4F46E5',
    fontWeight: '800',
    marginTop: 16,
  },
  detailTitle: {
    fontSize: 27,
    fontWeight: '900',
    color: '#172554',
    marginVertical: 10,
  },
  detailDescription: {
    color: '#475569',
    fontSize: 15,
    lineHeight: 24,
    marginVertical: 18,
  },
  lesson: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 14,
    marginVertical: 5,
  },
  lessonText: {
    color: '#334155',
    fontWeight: '700',
  },
  jsonBox: {
    backgroundColor: '#172554',
    borderRadius: 14,
    padding: 15,
    marginTop: 12,
  },
  jsonText: {
    color: '#C7D2FE',
    fontSize: 12,
    lineHeight: 19,
  },
});