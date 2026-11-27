import { useState } from 'react';
import { Image, Pressable, ScrollView, TextInput, View } from 'react-native';
import Checkbox from 'expo-checkbox';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import gosServIcon from '../assets/gos_serv.png';
import Text from '../src/components/Text';
import Button from '../src/components/Button';
import { screenStyles, colors } from '../src/styles';

export default function Auth() {
  const [userMode, setUserMode] = useState('schoolar');
  const [consent, setConsent] = useState(true);

  return (
    <SafeAreaView style={screenStyles.auth.screen} edges={['top', 'bottom']}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={screenStyles.auth.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={screenStyles.auth.topBar}>
          <Text style={screenStyles.auth.brand}>АРТЕФАКТ</Text>
          <Button variant="outline" onPress={() => router.push('/pc')} style={screenStyles.auth.pcButton}>
            <Text style={screenStyles.auth.pcText}>ПК ↗</Text>
          </Button>
        </View>

        <View style={screenStyles.auth.intro}>
          <Text style={screenStyles.auth.eyebrow}>НАВИГАТОР В ТВОРЧЕСКИЙ ВУЗ</Text>
          <Text style={screenStyles.auth.title}>ТВОЙ ПРОДЮСЕР{ '\n' }ПОСТУПЛЕНИЯ</Text>
          <Text style={screenStyles.auth.subtitle}>От первого «хочу» — до твоего имени в приказе о зачислении.</Text>
        </View>

        <View style={screenStyles.auth.form}>
          <Text style={screenStyles.auth.fieldLabel}>КАК ТЕБЯ ЗОВУТ</Text>
          <TextInput
            placeholder="Имя"
            placeholderTextColor={colors.subtle}
            style={screenStyles.auth.input}
            returnKeyType="next"
          />

          <View style={screenStyles.auth.modeSwitch}>
            <Pressable onPress={() => setUserMode('schoolar')} style={[screenStyles.auth.modeButton, userMode === 'schoolar' && screenStyles.auth.modeSelected]}>
              <Text style={[screenStyles.auth.modeText, userMode === 'schoolar' && screenStyles.auth.modeTextSelected]}>Школьник</Text>
            </Pressable>
            <Pressable onPress={() => setUserMode('student')} style={[screenStyles.auth.modeButton, userMode === 'student' && screenStyles.auth.modeSelected]}>
              <Text style={[screenStyles.auth.modeText, userMode === 'student' && screenStyles.auth.modeTextSelected]}>Студент СПО</Text>
            </Pressable>
          </View>

          <TextInput
            placeholder="Город / регион"
            placeholderTextColor={colors.subtle}
            style={screenStyles.auth.input}
            returnKeyType="done"
          />

          <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: consent }} onPress={() => setConsent((value) => !value)} style={screenStyles.auth.consentRow}>
            <Checkbox
              value={consent}
              color={consent ? colors.accent : colors.border}
              style={screenStyles.auth.checkbox}
            />
            <Text style={screenStyles.auth.consentText}>Согласие на обработку персональных данных</Text>
          </Pressable>
        </View>

        <View style={screenStyles.auth.actions}>
          <Button variant="light">
            <Text style={screenStyles.button.label}>ВОЙТИ ЧЕРЕЗ</Text>
            <Image source={gosServIcon} style={screenStyles.auth.gosIcon} resizeMode="contain" />
          </Button>
          <Button onPress={() => router.push('/quiz')}>
            <Text style={screenStyles.button.label}>НАЧАТЬ ПУТЬ</Text>
            <Text style={screenStyles.auth.startArrow}>↗</Text>
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
