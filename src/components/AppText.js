import React from 'react';
import { Text as NativeText } from 'react-native';
import { ROUNDED_FONT } from '../theme/tokens';

export default function AppText({ style, ...props }) {
  return <NativeText {...props} style={[{ fontFamily: ROUNDED_FONT }, style]} />;
}
