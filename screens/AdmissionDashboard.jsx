import { useState } from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Text from '../src/components/Text';
import Button from '../src/components/Button';
import { screenStyles, colors } from '../src/styles';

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
    <SafeAreaView edges={['top', 'bottom']} style={screenStyles.admissionDashboard.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={screenStyles.admissionDashboard.content} showsVerticalScrollIndicator={false}>
        <View style={screenStyles.admissionDashboard.header}>
          <View style={screenStyles.admissionDashboard.accessLine}>
            <Text style={screenStyles.admissionDashboard.eyebrow}>ДОСТУП ДЛЯ ПРИЕМНОЙ КОМИССИИ</Text>
            <Text style={screenStyles.admissionDashboard.openIcon}>↗</Text>
          </View>
          <Text style={screenStyles.admissionDashboard.title}>РЕЖИМ ПК</Text>
          <Text style={screenStyles.admissionDashboard.subtitle}>Аналитика · текущая кампания</Text>
        </View>

        <View style={screenStyles.admissionDashboard.metrics}>
          <Metric value="143" label="Лида" delta="+1" accent />
          <Metric value="48%" label="Регионы" />
          <Metric value="31%" label="Записи" />
        </View>

        <View style={screenStyles.admissionDashboard.sourceCard}>
          <Text style={screenStyles.admissionDashboard.cardLabel}>ОБРАЗОВАНИЕ АБИТУРИЕНТОВ</Text>
          <View style={screenStyles.admissionDashboard.chart}>
            <View style={screenStyles.admissionDashboard.schoolsBar} />
            <View style={screenStyles.admissionDashboard.collegeBar} />
          </View>
          <View style={screenStyles.admissionDashboard.legend}>
            <Text style={screenStyles.admissionDashboard.schoolLabel}>Школы 65%</Text>
            <Text style={screenStyles.admissionDashboard.collegeLabel}>СПО 35%</Text>
          </View>
        </View>

        <View style={screenStyles.admissionDashboard.topSection}>
          <View style={screenStyles.admissionDashboard.topHeading}>
            <Text style={screenStyles.admissionDashboard.topTitle}>ТОП-3 НАПРАВЛЕНИЙ</Text>
            <Text style={screenStyles.admissionDashboard.topCaption}>ЛАЙКИ</Text>
          </View>
          <Ranking number="01" name="Графический дизайн" score="86" />
          <Ranking number="02" name="Режиссура кино" score="64" />
          <Ranking number="03" name="Саунд-дизайн" score="51" />
        </View>

        <View style={screenStyles.admissionDashboard.mailCard}>
          <Text style={screenStyles.admissionDashboard.mailTitle}>Умная рассылка</Text>
          <Text style={screenStyles.admissionDashboard.mailCopy}>Доступно только с согласием{ '\n' }на обработку персональных данных.</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Выбрать аудиторию" onPress={() => setMenuOpen((value) => !value)} style={screenStyles.admissionDashboard.selectButton}>
            <Text numberOfLines={1} style={screenStyles.admissionDashboard.selectText}>{audience}</Text>
            <Text style={screenStyles.admissionDashboard.chevron}>{menuOpen ? '⌃' : '⌄'}</Text>
          </Pressable>
          {menuOpen && (
            <View style={screenStyles.admissionDashboard.options}>
              {audiences.map((option) => (
                <Pressable key={option} onPress={() => { setAudience(option); setMenuOpen(false); setSent(false); }} style={screenStyles.admissionDashboard.option}>
                  <Text style={screenStyles.admissionDashboard.optionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <Button onPress={prepareMailing}>
            <Text style={screenStyles.button.label}>{sent ? 'РАССЫЛКА ПОДГОТОВЛЕНА' : 'ЗАПУСТИТЬ РАССЫЛКУ'}</Text>
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Metric({ value, label, delta = '', accent = false }) {
  return (
    <View style={screenStyles.admissionDashboard.metricCard}>
      <Text style={[screenStyles.admissionDashboard.metricValue, accent && screenStyles.admissionDashboard.accentValue]}>{value}</Text>
      <View style={screenStyles.admissionDashboard.metricCaptionRow}>
        <Text style={screenStyles.admissionDashboard.metricLabel}>{label}</Text>
        {delta ? <Text style={screenStyles.admissionDashboard.delta}>{delta}</Text> : null}
      </View>
    </View>
  );
}

function Ranking({ number, name, score }) {
  return (
    <View style={screenStyles.admissionDashboard.rankRow}>
      <Text style={screenStyles.admissionDashboard.rankNumber}>{number}</Text>
      <Text style={screenStyles.admissionDashboard.rankName}>{name}</Text>
      <Text style={screenStyles.admissionDashboard.rankScore}>{score}</Text>
    </View>
  );
}
