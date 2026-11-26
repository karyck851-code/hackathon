import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import BottomTabs from '../src/components/BottomTabs';

const suggestions = ['Доп. баллы', 'Общага', 'Экзамены'];

export default function Mentor() {
  const [message, setMessage] = useState('');
  const [sentMessages, setSentMessages] = useState(/** @type {string[]} */ ([]));

  const sendMessage = (value = message) => {
    const next = value.trim();
    if (!next) return;
    setSentMessages((items) => [...items, next]);
    setMessage('');
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <StatusBar style="light" />
      <KeyboardAvoidingView style={styles.body} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          <View style={styles.sparkle}><Text style={styles.sparkleText}>✦</Text></View>
          <View>
            <Text style={styles.title}>ИИ-Ментор</Text>
            <Text style={styles.provider}>GigaChat</Text>
          </View>
        </View>

        <ScrollView style={styles.history} contentContainerStyle={styles.historyContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.timestamp}>СЕГОДНЯ, 9:27</Text>
          <View style={styles.userMessage}>
            <Text style={styles.userMessageText}>Что добавить в портфолио{ '\n' }на графический дизайн?</Text>
          </View>
          <View style={styles.answerCard}>
            <Text style={styles.answerEyebrow}>АРТЕФАКТ / ИИ</Text>
            <Text style={styles.answerTitle}>Покажи не только результат,{ '\n' }но и то, как ты мыслишь.</Text>
            <Advice number="01">8–12 лучших работ: плакаты,{ '\n' }айдентика, типографика.</Advice>
            <Advice number="02">2–3 проекта с процессом:{ '\n' }эскизы → поиск → решение.</Advice>
            <Advice number="03">Личный проект — то,{ '\n' }что по-настоящему твое.</Advice>
            <Text style={styles.disclaimer}>Сверь требования на сайте вуза —{ '\n' }они могут отличаться.</Text>
          </View>
          {sentMessages.map((item, index) => (
            <View key={`${index}-${item}`} style={styles.userMessage}>
              <Text style={styles.userMessageText}>{item}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.composer}>
          <View style={styles.suggestions}>
            {suggestions.map((item) => (
              <Pressable key={item} onPress={() => setMessage(item)} style={styles.suggestion}>
                <Text style={styles.suggestionText}>{item}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.inputRow}>
            <TextInput
              accessibilityLabel="Сообщение ИИ-ментору"
              value={message}
              onChangeText={setMessage}
              placeholder="Спроси о поступлении..."
              placeholderTextColor="#a1a1aa"
              returnKeyType="send"
              onSubmitEditing={() => sendMessage()}
              style={styles.input}
            />
            <Pressable accessibilityRole="button" accessibilityLabel="Отправить сообщение" onPress={() => sendMessage()} style={styles.sendButton}>
              <Text style={styles.sendArrow}>↑</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
      <BottomTabs active="mentor" />
    </SafeAreaView>
  );
}

function Advice({ number, children }) {
  return (
    <View style={styles.adviceRow}>
      <Text style={styles.adviceNumber}>{number}</Text>
      <Text style={styles.adviceText}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#121214' },
  body: { flex: 1, paddingTop: 12, paddingHorizontal: 20, paddingBottom: 18 },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 },
  sparkle: { height: 44, width: 44, borderRadius: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1f63d7' },
  sparkleText: { color: '#fff', fontSize: 28, lineHeight: 36 },
  title: { color: '#fff', fontSize: 21, lineHeight: 27, fontWeight: '700' },
  provider: { color: '#7ae4ff', fontSize: 10, lineHeight: 13, marginTop: 2 },
  history: { flex: 1 },
  historyContent: { gap: 18, paddingBottom: 16 },
  timestamp: { color: '#a1a1aa', fontSize: 9, lineHeight: 12, textAlign: 'center' },
  userMessage: { alignSelf: 'flex-end', width: '83%', backgroundColor: '#1f63d7', padding: 16, borderTopLeftRadius: 8, borderTopRightRadius: 8, borderBottomLeftRadius: 8 },
  userMessageText: { color: '#fff', fontSize: 14, lineHeight: 18 },
  answerCard: { width: '94%', backgroundColor: '#1e1e24', borderColor: '#2e2e36', borderWidth: 1, borderRadius: 8, padding: 16, gap: 14 },
  answerEyebrow: { color: '#7ae4ff', fontSize: 10, lineHeight: 13 },
  answerTitle: { color: '#fff', fontSize: 15, lineHeight: 19, fontWeight: '700' },
  adviceRow: { flexDirection: 'row', gap: 10 },
  adviceNumber: { color: '#7ae4ff', fontSize: 11, lineHeight: 14 },
  adviceText: { color: '#fff', fontSize: 12, lineHeight: 15, flex: 1 },
  disclaimer: { color: '#a1a1aa', fontSize: 11, lineHeight: 14 },
  composer: { gap: 12, paddingTop: 10 },
  suggestions: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  suggestion: { height: 32, flex: 1, borderColor: '#2e2e36', borderWidth: 1, borderRadius: 8, backgroundColor: '#1e1e24', alignItems: 'center', justifyContent: 'center' },
  suggestionText: { color: '#fff', fontSize: 11 },
  inputRow: { flexDirection: 'row', gap: 10 },
  input: { flex: 1, minHeight: 52, paddingHorizontal: 14, borderRadius: 8, borderColor: '#2e2e36', borderWidth: 1, backgroundColor: '#1e1e24', color: '#fff', fontSize: 13 },
  sendButton: { width: 52, height: 52, backgroundColor: '#7ae4ff', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  sendArrow: { color: '#121214', fontSize: 27, fontWeight: '700', lineHeight: 32 },
});
