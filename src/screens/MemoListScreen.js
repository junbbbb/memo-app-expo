import { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { loadMemos, deleteMemo } from '../storage/memoStorage';

function formatDate(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function MemoListScreen({ navigation }) {
  const [memos, setMemos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;
      loadMemos().then((m) => mounted && setMemos(m));
      return () => {
        mounted = false;
      };
    }, [])
  );

  const onDelete = (id) => {
    Alert.alert('삭제', '이 메모를 삭제할까요?', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: async () => {
          const next = await deleteMemo(id);
          setMemos(next);
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Edit', { id: item.id })}
      onLongPress={() => onDelete(item.id)}
      activeOpacity={0.7}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.preview} numberOfLines={2}>
          {item.content || ' '}
        </Text>
        <Text style={styles.meta}>{formatDate(item.updatedAt)}</Text>
      </View>
      <TouchableOpacity onPress={() => onDelete(item.id)} hitSlop={12}>
        <Text style={styles.deleteIcon}>🗑</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {memos.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            메모가 없어요.{'\n'}오른쪽 아래 + 버튼으로 추가하세요.
          </Text>
        </View>
      ) : (
        <FlatList
          data={memos}
          keyExtractor={(m) => m.id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 12 }}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Edit', { id: null })}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f7' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyText: { textAlign: 'center', color: '#666', fontSize: 16, lineHeight: 24 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: '600', color: '#111' },
  preview: { fontSize: 14, color: '#555', marginTop: 4 },
  meta: { fontSize: 12, color: '#999', marginTop: 8 },
  deleteIcon: { fontSize: 20, paddingLeft: 12 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  fabText: { color: '#fff', fontSize: 28, lineHeight: 30, marginTop: -2 },
});
