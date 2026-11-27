import { Pressable, View } from 'react-native';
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
import Text from './Text';
import { screenStyles } from '../styles';

const tabs = [
  { key: 'programs', label: 'Программы', route: '/programs', icon: svgProgramsInactiveIcon, activeIcon: svgProgramsIcon },
  { key: 'mentor', label: 'ИИ-Ментор', route: '/mentor', icon: svgMentorIcon, activeIcon: svgMentorActiveIcon },
  { key: 'calendar', label: 'Календарь', route: '/calendar', icon: svgCalendarIcon, activeIcon: svgCalendarActiveIcon },
];

export default function BottomTabs({ active }) {
  return (
    <View style={screenStyles.bottomTabs.bar}>
      {tabs.map((tab) => {
        const selected = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab.label}
            onPress={() => router.replace(tab.route)}
            style={screenStyles.bottomTabs.tab}
          >
            <View style={screenStyles.bottomTabs.iconSlot}>
              <SvgXml xml={selected ? tab.activeIcon || tab.icon : tab.icon} />
            </View>
            <Text style={[screenStyles.bottomTabs.label, selected && screenStyles.bottomTabs.selectedLabel]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
