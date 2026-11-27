import { Pressable } from 'react-native';
import { screenStyles } from '../styles';

export default function Button({ variant = 'primary', style, accessibilityRole = 'button', children, ...props }) {
  return (
    <Pressable
      {...props}
      accessibilityRole={accessibilityRole}
      style={({ pressed }) => [
        screenStyles.button.base,
        screenStyles.button[variant],
        style,
        pressed && screenStyles.button.pressed,
      ]}
    >
      {children}
    </Pressable>
  );
}
