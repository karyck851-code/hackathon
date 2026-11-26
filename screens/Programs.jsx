import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SvgXml } from 'react-native-svg';
import BottomTabs from '../src/components/BottomTabs';
import {
  svgAngularRibbon,
  svgBase,
  svgDiskFrontWeave,
  svgForegroundOrbit,
  svgGeometricAccents,
  svgRearOrbits,
  svgVioletDisk,
} from '../assets/figma/illustrations';

function ArtworkLayer({ xml, left, top }) {
  return <SvgXml xml={xml} style={{ position: 'absolute', left, top }} />;
}

export default function Programs() {
  const [saved, setSaved] = useState(false);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerLine}>
            <Text style={styles.eyebrow}>ТВОЯ ТРАЕКТОРИЯ</Text>
            <Text style={styles.counter}>01 — 12</Text>
          </View>
          <Text style={styles.title}>ПОДОБРАНО{ '\n' }ДЛЯ ТЕБЯ</Text>
        </View>

        <View style={styles.programCard}>
          <View style={styles.artwork}>
            <ArtworkLayer xml={svgBase} left={0} top={0} />
            <ArtworkLayer xml={svgRearOrbits} left={-36.1} top={-21.1} />
            <ArtworkLayer xml={svgVioletDisk} left={113.35} top={-9.94} />
            <ArtworkLayer xml={svgAngularRibbon} left={23.86} top={19.89} />
            <ArtworkLayer xml={svgDiskFrontWeave} left={226.71} top={122.3} />
            <ArtworkLayer xml={svgForegroundOrbit} left={-16.9} top={-15.91} />
            <ArtworkLayer xml={svgGeometricAccents} left={25.85} top={25.85} />

            <View style={styles.posterBadges}>
              <Text style={styles.budgetBadge}>БЮДЖЕТ</Text>
              <Text style={styles.matchBadge}>94% MATCH</Text>
            </View>
            <View style={styles.posterCaption}>
              <Text style={styles.posterWords}>DESIGN IS A{ '\n' }WAY OF SEEING</Text>
              <Text style={styles.posterArrow}>↗</Text>
            </View>
          </View>

          <View style={styles.programInfo}>
            <Text style={styles.programType}>БАКАЛАВРИАТ  /  54.03.01</Text>
            <Text style={styles.programName}>Графический дизайн</Text>
            <View style={styles.metrics}>
              <View style={styles.metric}><Text style={styles.metricLabel}>Балл</Text><Text style={styles.metricValue}>245</Text></View>
              <View style={styles.metric}><Text style={styles.metricLabel}>Стипендия</Text><Text style={styles.metricValue}>12 000 ₽</Text></View>
              <View style={styles.metric}><Text style={styles.metricLabel}>Отбор</Text><Text style={styles.metricText}>Портфолио</Text></View>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable accessibilityLabel="Пропустить программу" onPress={() => setSaved(false)} style={styles.skipButton}>
            <Text style={styles.skipText}>×</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => setSaved((value) => !value)} style={styles.likeButton}>
            <Text style={styles.likeText}>{saved ? '✓  Сохранено' : '♥  Хочу сюда'}</Text>
          </Pressable>
        </View>
        <Text style={styles.hint}>Свайп вправо — на шаг ближе к мечте</Text>
      </ScrollView>
      <BottomTabs active="programs" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#121214' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12 },
  header: { marginBottom: 16 },
  headerLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  eyebrow: { color: '#a1a1aa', fontSize: 10, lineHeight: 13 },
  counter: { color: '#a1a1aa', fontSize: 9, lineHeight: 13 },
  title: { color: '#fff', fontSize: 28, lineHeight: 36, fontWeight: '900', letterSpacing: 0.4 },
  programCard: { borderColor: '#2e2e36', borderWidth: 1, borderRadius: 8, overflow: 'hidden', backgroundColor: '#1e1e24' },
  artwork: { height: 258.53, overflow: 'hidden', backgroundColor: '#121214' },
  posterBadges: { position: 'absolute', top: 16, left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' },
  budgetBadge: { backgroundColor: '#121214', color: '#fff', paddingHorizontal: 18, paddingVertical: 7, fontSize: 9, lineHeight: 12 },
  matchBadge: { backgroundColor: '#7ae4ff', color: '#121214', paddingHorizontal: 18, paddingVertical: 7, fontSize: 9, lineHeight: 12, letterSpacing: 0.5 },
  posterCaption: { position: 'absolute', left: 16, right: 16, bottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  posterWords: { color: '#fff', fontFamily: 'monospace', fontSize: 8, lineHeight: 10 },
  posterArrow: { color: '#fff', fontSize: 28, lineHeight: 30, fontWeight: '700' },
  programInfo: { borderTopWidth: 5, borderTopColor: '#1f63d7', padding: 16, minHeight: 183 },
  programType: { color: '#a1a1aa', fontFamily: 'monospace', fontSize: 9, lineHeight: 12, marginBottom: 14 },
  programName: { color: '#fff', fontSize: 23, lineHeight: 29, fontWeight: '700', marginBottom: 14 },
  metrics: { flexDirection: 'row', justifyContent: 'space-between' },
  metric: { minWidth: 65 },
  metricLabel: { color: '#a1a1aa', fontSize: 9, lineHeight: 13, marginBottom: 5 },
  metricValue: { color: '#7ae4ff', fontFamily: 'monospace', fontSize: 15, lineHeight: 20 },
  metricText: { color: '#fff', fontSize: 12, lineHeight: 18 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 16 },
  skipButton: { height: 56, width: 58, borderRadius: 8, borderColor: '#2e2e36', borderWidth: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1e1e24' },
  skipText: { color: '#a1a1aa', fontSize: 32, lineHeight: 36 },
  likeButton: { flex: 1, height: 56, borderRadius: 8, backgroundColor: '#7ae4ff', borderRightWidth: 4, borderBottomWidth: 4, borderColor: '#104db5', alignItems: 'center', justifyContent: 'center' },
  likeText: { color: '#121214', fontSize: 13, fontWeight: '700' },
  hint: { color: '#a1a1aa', fontSize: 10, lineHeight: 14, textAlign: 'center', marginTop: 12 },
});
