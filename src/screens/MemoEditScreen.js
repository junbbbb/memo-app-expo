import { useEffect, useLayoutEffect, useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { getMemo, upsertMemo } from '../storage/memoStorage';

export default function MemoEditScreen({ route, navigation }) {
  const id = route.params?.id || null;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (id) {
      getMemo(id).then((m) => {
        if (m) {
          setTitle(m.title);
          setContent(m.content);
        }
      });
    }
  }, [id]);

  const onSave = async () => {
    if (!title.trim() && !content.trim()) {
      navigation.goBack();
      return;
    }
    await upsertMemo({ id, title, content });
    navigation.goBack();
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      title: id ? '메모 편집' : '새 메모',
      headerRight: () => (
        <TouchableOpacity onPress={onSave} hitSlop={10}>
          <Text style={styles.saveBtn}>저장</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, id, title, content]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TextInput
        style={styles.titleInput}
        placeholder="제목"
        value={title}
        onChangeText={setTitle}
        placeholderTextColor="#aaa"
      />
      <View style={styles.divider} />
      <TextInput
        style={styles.contentInput}
        placeholder="내용을 입력하세요..."
        value={content}
        onChangeText={setContent}
        placeholderTextColor="#aaa"
        multiline
        textAlignVertical="top"
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  titleInput: { fontSize: 20, fontWeight: '600', color: '#111', paddingVertical: 8 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 8 },
  contentInput: { flex: 1, fontSize: 16, color: '#222', lineHeight: 24 },
  saveBtn: { fontSize: 16, color: '#007aff', fontWeight: '600' },
});
