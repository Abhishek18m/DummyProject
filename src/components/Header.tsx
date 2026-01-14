import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

type Props = {
  title: string;
  right?: React.ReactNode;
  left?: React.ReactNode;
  testID?: string;
};

export function Header({title, right, left, testID}: Props) {
  return (
    <View testID={testID} style={styles.container}>
      <View style={styles.side}>{left}</View>
      <Text style={styles.title}>{title}</Text>
      <View style={[styles.side, styles.right]}>{right}</View>
    </View>
  );
}

export function HeaderIconButton({
  label,
  onPress,
  testID,
}: {
  label: string;
  onPress: () => void;
  testID?: string;
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={testID ?? label}
      testID={testID}
      onPress={onPress}
      style={styles.iconButton}>
      <Text style={styles.iconText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  side: {
    width: 90,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  right: {
    justifyContent: 'flex-end',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },
  iconButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  iconText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
  },
});

