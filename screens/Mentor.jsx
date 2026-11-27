import { useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import BottomTabs from '../src/components/BottomTabs';
import Text from '../src/components/Text';
import Button from '../src/components/Button';
import { screenStyles, colors } from '../src/styles';

const apiBaseUrl = process.env.EXPO_PUBLIC_MENTOR_API_URL?.replace(/\/$/, '');
const suggestions = ['Как собрать портфолио?', 'Какие есть творческие вузы?', 'Как подготовиться к экзаменам?'];
const welcomeMessage = {
  id: 'welcome',
  role: 'assistant',
  content: 'Привет! Я помогу разобраться с поступлением в творческий вуз: выбрать направление, подготовить портфолио и составить план. Расскажи, что тебе интересно и где ты сейчас учишься.',
};

export default function Mentor() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([welcomeMessage]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const historyRef = useRef(null);

  const sendMessage = async (value = message) => {
    const content = value.trim();
    if (!content || sending) return;
    if (!apiBaseUrl) {
      setError('Не задан адрес сервера. Настрой EXPO_PUBLIC_MENTOR_API_URL в .env и перезапусти Expo.');
      return;
    }

    const userMessage = { id: `${Date.now()}-user`, role: 'user', content };
    const conversation = [...messages, userMessage];
    setMessages(conversation);
    setMessage('');
    setError('');
    setSending(true);

    try {
      const response = await fetch(`${apiBaseUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: conversation
            .filter((item) => item.role === 'user' || item.role === 'assistant')
            .slice(-16)
            .map(({ role, content: messageContent }) => ({ role, content: messageContent })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Сервер не смог ответить.');
      if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('Ментор вернул пустой ответ. Попробуй ещё раз.');
      setMessages((current) => [...current, { id: `${Date.now()}-assistant`, role: 'assistant', content: data.reply.trim() }]);
    } catch (requestError) {
      setError(requestError.message || 'Не удалось подключиться к серверу ментора.');
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={screenStyles.mentor.screen}>
      <StatusBar style="light" />
      <KeyboardAvoidingView style={screenStyles.mentor.body} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={screenStyles.mentor.header}>
          <View style={screenStyles.mentor.sparkle}><Text style={screenStyles.mentor.sparkleText}>✦</Text></View>
          <View style={screenStyles.mentor.headerCopy}>
            <Text style={screenStyles.mentor.title}>ИИ-Ментор</Text>
            <Text style={screenStyles.mentor.provider}>GigaChat · поступление и портфолио</Text>
          </View>
        </View>

        <ScrollView
          ref={historyRef}
          style={screenStyles.mentor.history}
          contentContainerStyle={screenStyles.mentor.historyContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => historyRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((item) => (
            <View key={item.id} style={item.role === 'user' ? screenStyles.mentor.userMessage : screenStyles.mentor.answerCard}>
              {item.role === 'assistant' && <Text style={screenStyles.mentor.answerEyebrow}>АРТЕФАКТ / GIGACHAT</Text>}
              <Text selectable style={item.role === 'user' ? screenStyles.mentor.userMessageText : screenStyles.mentor.answerText}>{item.content}</Text>
            </View>
          ))}
          {sending && (
            <View style={screenStyles.mentor.typingBubble}>
              <ActivityIndicator size="small" color={colors.accent} />
              <Text style={screenStyles.mentor.typingText}>Ментор готовит ответ…</Text>
            </View>
          )}
        </ScrollView>

        <View style={screenStyles.mentor.composer}>
          {!apiBaseUrl && (
            <Text style={screenStyles.mentor.setupHint}>Для чата запусти API-сервер и укажи его адрес в .env.</Text>
          )}
          {!!error && <Text accessibilityRole="alert" style={screenStyles.mentor.error}>{error}</Text>}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={screenStyles.mentor.suggestions}>
            {suggestions.map((item) => (
              <Pressable key={item} disabled={sending} onPress={() => sendMessage(item)} style={screenStyles.mentor.suggestion}>
                <Text style={screenStyles.mentor.suggestionText}>{item}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <View style={screenStyles.mentor.inputRow}>
            <TextInput
              accessibilityLabel="Сообщение ИИ-ментору"
              value={message}
              onChangeText={setMessage}
              placeholder="Спроси о поступлении..."
              placeholderTextColor={colors.muted}
              returnKeyType="send"
              onSubmitEditing={() => sendMessage()}
              editable={!sending}
              maxLength={2000}
              style={screenStyles.mentor.input}
            />
            <Button
              variant="icon"
              accessibilityLabel="Отправить сообщение"
              disabled={sending || !message.trim()}
              onPress={() => sendMessage()}
              style={!message.trim() || sending ? screenStyles.button.disabled : undefined}
            >
              {sending ? <ActivityIndicator size="small" color={colors.background} /> : <Text style={screenStyles.mentor.sendArrow}>↑</Text>}
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
      <BottomTabs active="mentor" />
    </SafeAreaView>
  );
}
