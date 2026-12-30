import { Image, StyleSheet, Text, View } from 'react-native';

import { type Colors, useThemedStyles } from '@/theme';

/** Logo y nombre de la app, para el encabezado de cada pantalla. */
export function Brand() {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.brand}>
      <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
      <Text style={styles.name}>MyBills</Text>
    </View>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    logo: { width: 28, height: 28 },
    name: { fontSize: 17, fontWeight: '700', color: colors.primary },
  });
