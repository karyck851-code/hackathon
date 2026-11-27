import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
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
import Text from '../src/components/Text';
import Button from '../src/components/Button';
import { artworkLayerStyle, screenStyles } from '../src/styles';

function ArtworkLayer({ xml, left, top }) {
  return <SvgXml xml={xml} style={artworkLayerStyle(left, top)} />;
}

export default function Programs() {
  const [saved, setSaved] = useState(false);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={screenStyles.programs.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={screenStyles.programs.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={screenStyles.programs.header}>
          <View style={screenStyles.programs.headerLine}>
            <Text style={screenStyles.programs.eyebrow}>ТВОЯ ТРАЕКТОРИЯ</Text>
            <Text style={screenStyles.programs.counter}>01 — 12</Text>
          </View>
          <Text style={screenStyles.programs.title}>ПОДОБРАНО{ '\n' }ДЛЯ ТЕБЯ</Text>
        </View>

        <View style={screenStyles.programs.programCard}>
          <View style={screenStyles.programs.artwork}>
            <ArtworkLayer xml={svgBase} left={0} top={0} />
            <ArtworkLayer xml={svgRearOrbits} left={-36.1} top={-21.1} />
            <ArtworkLayer xml={svgVioletDisk} left={113.35} top={-9.94} />
            <ArtworkLayer xml={svgAngularRibbon} left={23.86} top={19.89} />
            <ArtworkLayer xml={svgDiskFrontWeave} left={226.71} top={122.3} />
            <ArtworkLayer xml={svgForegroundOrbit} left={-16.9} top={-15.91} />
            <ArtworkLayer xml={svgGeometricAccents} left={25.85} top={25.85} />

            <View style={screenStyles.programs.posterBadges}>
              <Text style={screenStyles.programs.budgetBadge}>БЮДЖЕТ</Text>
              <Text style={screenStyles.programs.matchBadge}>94% MATCH</Text>
            </View>
            <View style={screenStyles.programs.posterCaption}>
              <Text style={screenStyles.programs.posterWords}>DESIGN IS A{ '\n' }WAY OF SEEING</Text>
              <Text style={screenStyles.programs.posterArrow}>↗</Text>
            </View>
          </View>

          <View style={screenStyles.programs.programInfo}>
            <Text style={screenStyles.programs.programType}>БАКАЛАВРИАТ  /  54.03.01</Text>
            <Text style={screenStyles.programs.programName}>Графический дизайн</Text>
            <View style={screenStyles.programs.metrics}>
              <View style={screenStyles.programs.metric}><Text style={screenStyles.programs.metricLabel}>Балл</Text><Text style={screenStyles.programs.metricValue}>245</Text></View>
              <View style={screenStyles.programs.metric}><Text style={screenStyles.programs.metricLabel}>Стипендия</Text><Text style={screenStyles.programs.metricValue}>12 000 ₽</Text></View>
              <View style={screenStyles.programs.metric}><Text style={screenStyles.programs.metricLabel}>Отбор</Text><Text style={screenStyles.programs.metricText}>Портфолио</Text></View>
            </View>
          </View>
        </View>

        <View style={screenStyles.programs.actions}>
          <Pressable accessibilityLabel="Пропустить программу" onPress={() => setSaved(false)} style={screenStyles.programs.skipButton}>
            <Text style={screenStyles.programs.skipText}>×</Text>
          </Pressable>
          <Button onPress={() => setSaved((value) => !value)} style={screenStyles.programs.likeButton}>
            <Text style={screenStyles.programs.likeText}>{saved ? '✓  Сохранено' : '♥  Хочу сюда'}</Text>
          </Button>
        </View>
        <Text style={screenStyles.programs.hint}>Свайп вправо — на шаг ближе к мечте</Text>
      </ScrollView>
      <BottomTabs active="programs" />
    </SafeAreaView>
  );
}
