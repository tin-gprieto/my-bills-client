import { StyleSheet, Text, View } from 'react-native';

import type { PartStatus } from '@/api/health';
import { type Colors, useTheme, useThemedStyles } from '@/theme';

type Look = { icon: string; label: string; color: keyof Colors; background: keyof Colors };

const LOOK: Record<PartStatus, Look> = {
  ok: { icon: '✓', label: 'OK', color: 'okText', background: 'okBackground' },
  error: { icon: '!', label: 'Error', color: 'errorText', background: 'errorBackground' },
  unknown: { icon: 'i', label: '—', color: 'infoText', background: 'infoBackground' },
};

type Props = {
  name: string;
  detail: string;
  status: PartStatus;
  last?: boolean;
};

export function StatusRow({ name, detail, status, last }: Props) {
  const look = LOOK[status];
  const { colors } = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.row, !last && styles.divider]}>
      <View style={[styles.icon, { backgroundColor: colors[look.background] }]}>
        <Text style={[styles.iconText, { color: colors[look.color] }]}>{look.icon}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.detail}>{detail}</Text>
      </View>
      <Text style={[styles.label, { color: colors[look.color] }]}>{look.label}</Text>
    </View>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    row: { minHeight: 64, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
    divider: { borderBottomWidth: 1, borderBottomColor: colors.border },
    icon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    iconText: { fontSize: 18, fontWeight: '700' },
    info: { flex: 1 },
    name: { fontSize: 15, fontWeight: '600', color: colors.text },
    detail: { fontSize: 13, color: colors.muted },
    label: { fontSize: 15, fontWeight: '600' },
  });
