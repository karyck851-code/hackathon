import React, { useState } from 'react';
import { router } from 'expo-router';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity, 
  Dimensions
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

// Цвета из макета
const COLORS = {
  background: '#0d0f12',
  cardBg: '#15181e',
  cardActiveBg: '#101d2d',
  primary: '#6bcbf9', // Голубой
  textMain: '#ffffff',
  textSecondary: '#7d8590',
  textDark: '#1c1c1c', // Для текста на кнопке
  borderColor: '#23262d',
  activeBorder: '#6bcbf9',
};

const INTERESTS = [
  {
    id: '01',
    title: 'Сцена',
    subtitle: 'В центре внимания',
  },
  {
    id: '02',
    title: 'Камера',
    subtitle: 'Лови свой ракурс',
  },
  {
    id: '03',
    title: 'Холст',
    subtitle: 'Мысли образами',
  },
  {
    id: '04',
    title: 'Код и звук',
    subtitle: 'Создавай новое',
  },
];

export default function Quiz() {
  const [selectedId, setSelectedId] = useState('02'); // По умолчанию выбрано "Камера"

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.content}>
        
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            {/* Рисуем стрелку влево через символ */}
            <Text style={styles.backArrow}>←</Text> 
            <Text style={styles.backText}>НАЗАД</Text>
          </TouchableOpacity>
          <Text style={styles.headerStep}>01/03</Text>
        </View>

        {/* --- PROGRESS BAR --- */}
        <View style={styles.progressBarBg}>
          <View style={styles.progressBarFill} />
        </View>

        {/* --- TITLES --- */}
        <View style={styles.titleSection}>
          <Text style={styles.label}>ЗНАКОМИМСЯ С ТОБОЙ</Text>
          <Text style={styles.mainTitle}>ЧТО ТЕБЕ{'\n'}БЛИЖЕ?</Text>
          <Text style={styles.subTitle}>Выбери то, от чего загораются глаза.</Text>
        </View>

        {/* --- GRID --- */}
        <View style={styles.grid}>
          {INTERESTS.map((item) => {
            const isSelected = selectedId === item.id;
            
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.8}
                onPress={() => setSelectedId(item.id)}
                style={[
                  styles.card,
                  isSelected && styles.cardActive
                ]}
              >
                {/* Номер */}
                <Text style={[
                  styles.cardNumber, 
                  isSelected && styles.cardNumberActive
                ]}>
                  {item.id}
                </Text>

                {/* Заголовок */}
                <Text style={styles.cardTitle}>{item.title}</Text>

                {/* Подзаголовок (внизу) */}
                <View style={styles.cardFooter}>
                   <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                </View>

                {/* Галочка для активного состояния (Рисуем через View и Text) */}
                {isSelected && (
                  <View style={styles.checkIcon}>
                    <Text style={styles.checkText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* --- SPACER --- */}
        <View style={{ flex: 1 }} />

        {/* --- BOTTOM BUTTON --- */}
        <TouchableOpacity style={styles.nextButton} onPress={() => router.push('/programs')}>
          <Text style={styles.nextButtonText}>ДАЛЕЕ</Text>
          {/* Рисуем стрелку вправо через символ */}
          <Text style={styles.nextButtonArrow}>→</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backArrow: {
    color: COLORS.primary,
    fontSize: 18,
    marginRight: 6,
    marginTop: -2, // Небольшая коррекция для выравнивания
  },
  backText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  headerStep: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '500',
  },

  // Progress Bar
  progressBarBg: {
    height: 2,
    backgroundColor: '#23262d',
    borderRadius: 1,
    marginBottom: 40,
    width: '100%',
  },
  progressBarFill: {
    height: 2,
    width: '35%',
    backgroundColor: COLORS.primary,
    borderRadius: 1,
  },

  // Titles
  titleSection: {
    marginBottom: 30,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 10,
  },
  mainTitle: {
    color: COLORS.textMain,
    fontSize: 38,
    fontWeight: '800',
    lineHeight: 42,
    marginBottom: 15,
    textTransform: 'uppercase',
  },
  subTitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },

  // Grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12, 
  },
  card: {
    width: (width - 40 - 12) / 2, 
    height: 160,
    backgroundColor: COLORS.cardBg,
    borderRadius: 8,
    padding: 15,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'transparent',
    marginBottom: 12,
  },
  cardActive: {
    backgroundColor: COLORS.cardActiveBg,
    borderColor: COLORS.activeBorder,
    borderWidth: 1,
  },
  cardNumber: {
    color: COLORS.primary,
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 8,
    opacity: 0.8,
  },
  cardNumberActive: {
    opacity: 1,
  },
  cardTitle: {
    color: COLORS.textMain,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardFooter: {
    marginTop: 'auto',
  },
  cardSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '400',
  },
  
  // Рисуем галочку вручную
  checkIcon: {
    position: 'absolute',
    top: 15,
    right: 15,
  },
  checkText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Bottom Button
  nextButton: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    bottom:40,

  },
  nextButtonText: {
    color: COLORS.textDark,
    fontSize: 16,
    fontWeight: '700',
    marginRight: 8,
    textTransform: 'uppercase',
  },
  nextButtonArrow: {
    color: COLORS.textDark,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: -2,
  },
});
