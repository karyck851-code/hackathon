import React, { useState } from 'react';
import { router } from 'expo-router';
import { View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Text from '../src/components/Text';
import Button from '../src/components/Button';
import { screenStyles } from '../src/styles';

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
    <SafeAreaView edges={['top', 'bottom']} style={screenStyles.quiz.container}>
      <StatusBar style="light" />

      <View style={screenStyles.quiz.content}>

        {/* --- HEADER --- */}
        <View style={screenStyles.quiz.header}>
          <TouchableOpacity style={screenStyles.quiz.backButton} onPress={() => router.back()}>
            {/* Рисуем стрелку влево через символ */}
            <Text style={screenStyles.quiz.backArrow}>←</Text>
            <Text style={screenStyles.quiz.backText}>НАЗАД</Text>
          </TouchableOpacity>
          <Text style={screenStyles.quiz.headerStep}>01/03</Text>
        </View>

        {/* --- PROGRESS BAR --- */}
        <View style={screenStyles.quiz.progressBarBg}>
          <View style={screenStyles.quiz.progressBarFill} />
        </View>

        {/* --- TITLES --- */}
        <View style={screenStyles.quiz.titleSection}>
          <Text style={screenStyles.quiz.label}>ЗНАКОМИМСЯ С ТОБОЙ</Text>
          <Text style={screenStyles.quiz.mainTitle}>ЧТО ТЕБЕ{'\n'}БЛИЖЕ?</Text>
          <Text style={screenStyles.quiz.subTitle}>Выбери то, от чего загораются глаза.</Text>
        </View>

        {/* --- GRID --- */}
        <View style={screenStyles.quiz.grid}>
          {INTERESTS.map((item) => {
            const isSelected = selectedId === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.8}
                onPress={() => setSelectedId(item.id)}
                style={[
                  screenStyles.quiz.card,
                  isSelected && screenStyles.quiz.cardActive
                ]}
              >
                {/* Номер */}
                <Text style={[
                  screenStyles.quiz.cardNumber,
                  isSelected && screenStyles.quiz.cardNumberActive
                ]}>
                  {item.id}
                </Text>

                {/* Заголовок */}
                <Text style={screenStyles.quiz.cardTitle}>{item.title}</Text>

                {/* Подзаголовок (внизу) */}
                <View style={screenStyles.quiz.cardFooter}>
                   <Text style={screenStyles.quiz.cardSubtitle}>{item.subtitle}</Text>
                </View>

                {/* Галочка для активного состояния (Рисуем через View и Text) */}
                {isSelected && (
                  <View style={screenStyles.quiz.checkIcon}>
                    <Text style={screenStyles.quiz.checkText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* --- SPACER --- */}
        <View style={screenStyles.quiz.spacer} />

        {/* --- BOTTOM BUTTON --- */}
        <Button onPress={() => router.push('/programs')} style={screenStyles.quiz.nextButton}>
          <Text style={screenStyles.quiz.nextButtonText}>ДАЛЕЕ</Text>
          {/* Рисуем стрелку вправо через символ */}
          <Text style={screenStyles.quiz.nextButtonArrow}>→</Text>
        </Button>

      </View>
    </SafeAreaView>
  );
}
