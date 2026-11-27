import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import BottomTabs from '../src/components/BottomTabs';
import Text from '../src/components/Text';
import Button from '../src/components/Button';
import { screenStyles, colors } from '../src/styles';

const filters = ['Все', 'Олимпиады', 'Дедлайны'];

export default function Calendar() {
  const [filter, setFilter] = useState('Все');
  const [registered, setRegistered] = useState(false);
  const showOlympiad = filter === 'Все' || filter === 'Олимпиады';
  const showOpenDay = filter === 'Все';

  return (
    <SafeAreaView edges={['top', 'bottom']} style={screenStyles.calendar.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={screenStyles.calendar.content} showsVerticalScrollIndicator={false}>
        <View style={screenStyles.calendar.heading}>
          <Text style={screenStyles.calendar.eyebrow}>ТВОИ ВАЖНЫЕ ДАТЫ</Text>
          <Text style={screenStyles.calendar.title}>МОЙ{ '\n' }КАЛЕНДАРЬ</Text>
        </View>

        <View style={screenStyles.calendar.filters}>
          {filters.map((item) => {
            const selected = filter === item;
            return (
              <Pressable key={item} onPress={() => setFilter(item)} style={[screenStyles.calendar.filter, selected && screenStyles.calendar.filterSelected]}>
                <Text style={[screenStyles.calendar.filterText, selected && screenStyles.calendar.filterTextSelected]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={screenStyles.calendar.monthRow}>
          <Text style={screenStyles.calendar.month}>МАЙ</Text>
          <Text style={screenStyles.calendar.eventCount}>{showOlympiad && showOpenDay ? '02' : showOlympiad || showOpenDay ? '01' : '00'} СОБЫТИЯ</Text>
        </View>

        <View style={screenStyles.calendar.events}>
          {showOlympiad && (
            <View style={screenStyles.calendar.eventCard}>
              <View style={screenStyles.calendar.dateAndBonus}>
                <View style={screenStyles.calendar.dateRow}><Text style={screenStyles.calendar.dateNumber}>15</Text><Text style={screenStyles.calendar.monthSmall}>МАЯ</Text></View>
                <Text style={screenStyles.calendar.bonus}>+10 баллов</Text>
              </View>
              <Text style={screenStyles.calendar.eventTitle}>Олимпиада{ '\n' }Арт-Прорыв</Text>
              <Text style={screenStyles.calendar.description}>Онлайн · для 10–11 классов</Text>
              <Button variant={registered ? 'success' : 'primary'} onPress={() => setRegistered((value) => !value)}>
                <Text style={[screenStyles.button.label, registered && screenStyles.button.successLabel]}>{registered ? '✓  Вы записаны' : 'Записаться  ↗'}</Text>
              </Button>
            </View>
          )}

          {showOpenDay && (
            <View style={screenStyles.calendar.eventCard}>
              <View style={screenStyles.calendar.dateRow}><Text style={screenStyles.calendar.dateNumber}>22</Text><Text style={screenStyles.calendar.monthSmall}>МАЯ</Text></View>
              <Text style={screenStyles.calendar.openDayTitle}>День открытых дверей</Text>
              <Text style={screenStyles.calendar.description}>Кампус вуза · 12:00</Text>
              <View style={screenStyles.calendar.goingBadge}><Text style={screenStyles.calendar.goingText}>✓  Вы идете</Text></View>
            </View>
          )}

          {!showOlympiad && !showOpenDay && (
            <View style={screenStyles.calendar.emptyState}>
              <Text style={screenStyles.calendar.emptyTitle}>Пока нет дедлайнов</Text>
              <Text style={screenStyles.calendar.emptyText}>Новые важные даты появятся здесь.</Text>
            </View>
          )}
        </View>

        <View style={screenStyles.calendar.reminder}>
          <Text style={screenStyles.calendar.reminderArrow}>↳</Text>
          <Text style={screenStyles.calendar.reminderText}>Все под контролем. Напомним{ '\n' }о событиях за день до начала.</Text>
        </View>
      </ScrollView>
      <BottomTabs active="calendar" />
    </SafeAreaView>
  );
}
