import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import {
  svgCalendarActiveIcon,
  svgCalendarIcon,
  svgMentorActiveIcon,
  svgMentorIcon,
  svgProgramsInactiveIcon,
  svgProgramsIcon,
} from '../../assets/figma/illustrations';

const tabs = [
  { key: 'programs', label: 'Программы', route: '/programs', icon: svgProgramsInactiveIcon, activeIcon: svgProgramsIcon },
  { key: 'mentor', label: 'ИИ-Ментор', route: '/mentor', icon: svgMentorIcon, activeIcon: svgMentorActiveIcon },
  { key: 'calendar', label: 'Календарь', route: '/calendar', icon: svgCalendarIcon, activeIcon: svgCalendarActiveIcon },
];

export default function BottomTabs({ active }) {
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => {
        const selected = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab.label}
            onPress={() => router.replace(tab.route)}
            style={styles.tab}
          >
            <View style={styles.iconSlot}>
              <SvgXml xml={selected ? tab.activeIcon || tab.icon : tab.icon} />
            </View>
            <Text style={[styles.label, selected && styles.selectedLabel]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#2e2e36',
    backgroundColor: '#121214',
    paddingHorizontal: 12,
  },
  tab: { flex: 1, height: 54, alignItems: 'center', justifyContent: 'center', gap: 5 },
  iconSlot: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center' },
  label: { color: '#a1a1aa', fontSize: 10, lineHeight: 14 },
  selectedLabel: { color: '#7ae4ff', fontWeight: '700' },
});
