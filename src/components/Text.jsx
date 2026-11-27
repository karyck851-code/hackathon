import { Text as NativeText } from 'react-native';
import { screenStyles } from '../styles';

export default function Text({ style, ...props }) {
  return <NativeText {...props} style={[screenStyles.typography.body, style]} />;
}
