import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import BottomTabs from '../src/components/BottomTabs';

const filters = ['Все', 'Олимпиады', 'Дедлайны'];

export default function Calendar() {
  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heading}>
          <Text style={styles.eyebrow}>ТВОИ ВАЖНЫЕ ДАТЫ</Text>
          <Text style={styles.title}>МОЙ{ '\n' }КАЛЕНДАРЬ</Text>
        </View>

        <View style={styles.filters}>
          {filters.map((item) => (
            <View key={item} style={[styles.filter, item === 'Все' && styles.filterSelected]}>
              <Text style={[styles.filterText, item === 'Все' && styles.filterTextSelected]}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.monthRow}>
          <Text style={styles.month}>МАЙ</Text>
          <Text style={styles.eventCount}>02 СОБЫТИЯ</Text>
        </View>

        <View style={styles.events}>
          <View style={styles.eventCard}>
              <View style={styles.dateAndBonus}>
                <View style={styles.dateRow}><Text style={styles.dateNumber}>15</Text><Text style={styles.monthSmall}>МАЯ</Text></View>
                <Text style={styles.bonus}>+10 баллов</Text>
              </View>
              <Text style={styles.eventTitle}>Олимпиада{ '\n' }Арт-Прорыв</Text>
              <Text style={styles.description}>Онлайн · для 10–11 классов</Text>
              <View style={styles.registerButton}>
                <Text style={styles.registerText}>Записаться  ↗</Text>
              </View>
          </View>

          <View style={styles.eventCard}>
              <View style={styles.dateRow}><Text style={styles.dateNumber}>22</Text><Text style={styles.monthSmall}>МАЯ</Text></View>
              <Text style={styles.openDayTitle}>День открытых дверей</Text>
              <Text style={styles.description}>Кампус вуза · 12:00</Text>
              <View style={styles.goingBadge}><Text style={styles.goingText}>✓  Вы идете</Text></View>
          </View>
        </View>

        <View style={styles.reminder}>
          <Text style={styles.reminderArrow}>↳</Text>
          <Text style={styles.reminderText}>Все под контролем. Напомним{ '\n' }о событиях за день до начала.</Text>
        </View>
      </ScrollView>
      <BottomTabs active="calendar" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#121214' },
  content: { paddingTop: 12, paddingHorizontal: 20, paddingBottom: 16, gap: 20 },
  heading: { gap: 8 },
  eyebrow: { color: '#a1a1aa', fontSize: 10, lineHeight: 13 },
  title: { color: '#fff', fontSize: 28, lineHeight: 36, fontWeight: '900', letterSpacing: 0.3 },
  filters: { flexDirection: 'row', gap: 8 },
  filter: { height: 36, flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 8, borderWidth: 1, borderColor: '#2e2e36', backgroundColor: '#1e1e24' },
  filterText: { color: '#a1a1aa', fontSize: 12 },
  filterSelected: { backgroundColor: '#7ae4ff', borderColor: '#7ae4ff', flex: 0.55 },
  filterTextSelected: { color: '#121214', fontWeight: '700' },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between' },
  month: { color: '#fff', fontFamily: 'monospace', fontSize: 11, lineHeight: 16 },
  eventCount: { color: '#a1a1aa', fontFamily: 'monospace', fontSize: 9, lineHeight: 14 },
  events: { gap: 14 },
  eventCard: { padding: 16, gap: 13, borderWidth: 1, borderColor: '#2e2e36', borderRadius: 8, backgroundColor: '#1e1e24' },
  dateAndBonus: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dateRow: { height: 48, flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateNumber: { color: '#fff', fontFamily: 'monospace', fontSize: 39, lineHeight: 48 },
  monthSmall: { color: '#a1a1aa', fontFamily: 'monospace', fontSize: 10 },
  bonus: { color: '#c5a6ff', backgroundColor: '#302343', paddingHorizontal: 15, paddingVertical: 7, fontSize: 11, fontWeight: '700' },
  eventTitle: { color: '#fff', fontSize: 21, lineHeight: 27, fontWeight: '700' },
  openDayTitle: { color: '#fff', fontSize: 19, lineHeight: 25, fontWeight: '700' },
  description: { color: '#a1a1aa', fontSize: 11, lineHeight: 14 },
  registerButton: { height: 44, borderRadius: 6, backgroundColor: '#7ae4ff', borderRightWidth: 4, borderBottomWidth: 4, borderColor: '#104db5', alignItems: 'center', justifyContent: 'center' },
  registerText: { color: '#121214', fontSize: 12, fontWeight: '700' },
  goingBadge: { height: 30, backgroundColor: '#558200', justifyContent: 'center', paddingHorizontal: 8 },
  goingText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  emptyState: { borderWidth: 1, borderColor: '#2e2e36', borderRadius: 8, padding: 20, backgroundColor: '#1e1e24', gap: 8 },
  emptyTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  emptyText: { color: '#a1a1aa', fontSize: 12 },
  reminder: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  reminderArrow: { color: '#1f63d7', fontSize: 22, fontWeight: '700' },
  reminderText: { color: '#a1a1aa', fontSize: 11, lineHeight: 14 },
});
