export const COLORS = {
  primary: '#0066cc',      // MediLink Blue
  secondary: '#4b9cd3',
  background: '#f8f9fa',
  surface: '#ffffff',
  text: '#212529',
  textSecondary: '#6c757d',
  success: '#28a745',      // Accepted/Completed
  danger: '#dc3545',       // Rejected/Cancelled
  warning: '#ffc107',      // Pending
  border: '#dee2e6',
  placeholder: '#adb5bd',
  lightBlue: '#e6f0fa',
  shadow: '#000000'
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32
};

export const SHADOWS = {
  sm: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
  md: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  }
};
