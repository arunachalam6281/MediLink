import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../theme/theme';

export default function CustomButton({ 
  title, 
  onPress, 
  type = 'primary', 
  loading = false, 
  disabled = false, 
  style = {} 
}) {
  const getButtonBg = () => {
    if (disabled) return COLORS.placeholder;
    switch (type) {
      case 'success': return COLORS.success;
      case 'danger': return COLORS.danger;
      case 'secondary': return COLORS.secondary;
      case 'primary':
      default: return COLORS.primary;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button, 
        { backgroundColor: getButtonBg() }, 
        style
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color="#fff" size="small" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    ...SHADOWS.sm
  },
  text: {
    color: '#ffffff',
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
  }
});
