import React from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { COLORS } from '../config';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];

export function Icon({ name, size = 22, color = COLORS.text }: { name: IconName; size?: number; color?: string }) {
  return <Ionicons name={name} size={size} color={color} accessible={false} />;
}
