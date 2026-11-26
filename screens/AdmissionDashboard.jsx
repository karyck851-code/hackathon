import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const audiences = ['Школьники · интерес к дизайну', 'Студенты СПО · интерес к дизайну', 'Все абитуриенты'];

export default function AdmissionDashboard() {
  const [consent, setConsent] = useState(false);
  const [audience, setAudience] = useState(audiences[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const prepareMailing = () => {
    if (consent) {
      setSent(true);
      return;
    }

    Alert.alert(
      'Согласие на обработку данных',
      'Для запуска рассылки нужно согласие абитуриентов на обработку персональных данных.',
      [
        { text: 'Отмена', style: 'cancel' },
        { text: 'Согласен', onPress: () => setConsent(true) },
      ],
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.accessLine}>
            <Text style={styles.eyebrow}>ДОСТУП ДЛЯ ПРИЕМНОЙ КОМИССИИ</Text>
            <Text style={styles.openIcon}>↗</Text>
          </View>
          <Text style={styles.title}>РЕЖИМ ПК</Text>
          <Text style={styles.subtitle}>Аналитика · текущая кампания</Text>
        </View>

        <View style={styles.metrics}>
          <Metric value="143" label="Лида" delta="+1" accent />
          <Metric value="48%" label="Регионы" />
          <Metric value="31%" label="Записи" />
        </View>

        <View style={styles.sourceCard}>
          <Text style={styles.cardLabel}>ОБРАЗОВАНИЕ АБИТУРИЕНТОВ</Text>
          <View style={styles.chart}>
            <View style={styles.schoolsBar} />
            <View style={styles.collegeBar} />
          </View>
          <View style={styles.legend}>
            <Text style={styles.schoolLabel}>Школы 65%</Text>
            <Text style={styles.collegeLabel}>СПО 35%</Text>
          </View>
        </View>

        <View style={styles.topSection}>
          <View style={styles.topHeading}>
            <Text style={styles.topTitle}>ТОП-3 НАПРАВЛЕНИЙ</Text>
            <Text style={styles.topCaption}>ЛАЙКИ</Text>
          </View>
          <Ranking number="01" name="Графический дизайн" score="86" />
          <Ranking number="02" name="Режиссура кино" score="64" />
          <Ranking number="03" name="Саунд-дизайн" score="51" />
        </View>

        <View style={styles.mailCard}>
          <Text style={styles.mailTitle}>Умная рассылка</Text>
          <Text style={styles.mailCopy}>Доступно только с согласием{ '\n' }на обработку персональных данных.</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Выбрать аудиторию" onPress={() => setMenuOpen((value) => !value)} style={styles.selectButton}>
            <Text numberOfLines={1} style={styles.selectText}>{audience}</Text>
            <Text style={styles.chevron}>{menuOpen ? '⌃' : '⌄'}</Text>
          </Pressable>
          {menuOpen && (
            <View style={styles.options}>
              {audiences.map((option) => (
                <Pressable key={option} onPress={() => { setAudience(option); setMenuOpen(false); setSent(false); }} style={styles.option}>
                  <Text style={styles.optionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <Pressable onPress={prepareMailing} style={styles.sendButton}>
            <Text style={styles.sendText}>{sent ? 'РАССЫЛКА ПОДГОТОВЛЕНА' : 'ЗАПУСТИТЬ РАССЫЛКУ'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Metric({ value, label, delta = '', accent = false }) {
  return (
    <View style={styles.metricCard}>
      <Text style={[styles.metricValue, accent && styles.accentValue]}>{value}</Text>
      <View style={styles.metricCaptionRow}>
        <Text style={styles.metricLabel}>{label}</Text>
        {delta ? <Text style={styles.delta}>{delta}</Text> : null}
      </View>
    </View>
  );
}

function Ranking({ number, name, score }) {
  return (
    <View style={styles.rankRow}>
      <Text style={styles.rankNumber}>{number}</Text>
      <Text style={styles.rankName}>{name}</Text>
      <Text style={styles.rankScore}>{score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#121214' },
  content: { paddingTop: 12, paddingHorizontal: 20, paddingBottom: 24, gap: 18 },
  header: { gap: 6 },
  accessLine: { height: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: '#5ac3dd', fontSize: 10, lineHeight: 13 },
  openIcon: { color: '#a1a1aa', fontSize: 15, lineHeight: 19 },
  title: { color: '#fff', fontSize: 27, lineHeight: 35, fontWeight: '900' },
  subtitle: { color: '#a1a1aa', fontSize: 12, lineHeight: 15 },
  metrics: { flexDirection: 'row', gap: 8 },
  metricCard: { flex: 1, height: 99, padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#2e2e36', backgroundColor: '#1e1e24', justifyContent: 'space-between' },
  metricValue: { color: '#fff', fontFamily: 'monospace', fontSize: 28, lineHeight: 36 },
  accentValue: { color: '#7ae4ff' },
  metricCaptionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metricLabel: { color: '#a1a1aa', fontSize: 10, lineHeight: 13 },
  delta: { color: '#7ae4ff', fontFamily: 'monospace', fontSize: 9 },
  sourceCard: { gap: 12, padding: 16, borderWidth: 1, borderColor: '#2e2e36', borderRadius: 8, backgroundColor: '#1e1e24' },
  cardLabel: { color: '#a1a1aa', fontSize: 9, lineHeight: 13 },
  chart: { height: 10, flexDirection: 'row', backgroundColor: '#2e2e36' },
  schoolsBar: { width: '65%', backgroundColor: '#7ae4ff' },
  collegeBar: { flex: 1, backgroundColor: '#1f63d7' },
  legend: { flexDirection: 'row', justifyContent: 'space-between' },
  schoolLabel: { color: '#7ae4ff', fontSize: 10 },
  collegeLabel: { color: '#1f63d7', fontSize: 10 },
  topSection: { gap: 4 },
  topHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  topTitle: { color: '#fff', fontSize: 14, fontWeight: '700' },
  topCaption: { color: '#a1a1aa', fontSize: 9 },
  rankRow: { height: 28, flexDirection: 'row', alignItems: 'center', gap: 10 },
  rankNumber: { color: '#1f63d7', fontFamily: 'monospace', fontSize: 11 },
  rankName: { color: '#fff', fontSize: 12, flex: 1 },
  rankScore: { color: '#7ae4ff', fontFamily: 'monospace', fontSize: 15 },
  mailCard: { gap: 12, padding: 16, borderWidth: 1, borderColor: '#2e2e36', borderRadius: 8, backgroundColor: '#1e1e24' },
  mailTitle: { color: '#fff', fontSize: 15, lineHeight: 20, fontWeight: '700' },
  mailCopy: { color: '#a1a1aa', fontSize: 11, lineHeight: 14 },
  selectButton: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: '#2e2e36', backgroundColor: '#121214' },
  selectText: { color: '#fff', fontSize: 10, flex: 1, marginRight: 8 },
  chevron: { color: '#a1a1aa', fontSize: 16 },
  options: { borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#2e2e36' },
  option: { paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#121214', borderBottomWidth: 1, borderBottomColor: '#2e2e36' },
  optionText: { color: '#fff', fontSize: 11 },
  sendButton: { height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: '#7ae4ff', borderBottomWidth: 4, borderRightWidth: 4, borderColor: '#104db5' },
  sendText: { color: '#121214', fontSize: 12, fontWeight: '700' },
});
