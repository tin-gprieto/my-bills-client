import Constants from 'expo-constants';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fetchHealth, type Health } from '@/api/health';
import { StatusRow } from '@/components/status-row';
import { colors } from '@/constants/theme';

type Check = Health & { checkedAt: Date };

async function runCheck(): Promise<Check> {
  return { ...(await fetchHealth()), checkedAt: new Date() };
}

export default function SystemStatusScreen() {
  const [check, setCheck] = useState<Check | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    runCheck().then((result) => {
      setCheck(result);
      setLoading(false);
    });
  }, []);

  const retry = useCallback(async () => {
    setLoading(true);
    setCheck(await runCheck());
    setLoading(false);
  }, []);

  const allOk = check?.api === 'ok' && check.database === 'ok';
  const title = !check ? 'Revisando…' : allOk ? 'Todo conectado' : 'Hay un problema';
  const apiDetail =
    check?.api === 'error'
      ? 'Sin conexión'
      : check?.latencyMs !== undefined
        ? `Actix, ${check.latencyMs} ms`
        : 'Actix';

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.brand}>MyBills</Text>
          <Text style={styles.title}>{title}</Text>
        </View>
        <View style={styles.card}>
          <StatusRow
            name="App"
            detail={`Expo, versión ${Constants.expoConfig?.version ?? '?'}`}
            status="ok"
          />
          <StatusRow name="API" detail={apiDetail} status={check?.api ?? 'unknown'} />
          <StatusRow
            name="Base de datos"
            detail={check?.database === 'error' ? 'Sin conexión' : 'PostgreSQL'}
            status={check?.database ?? 'unknown'}
            last
          />
        </View>
        {check && (
          <Text style={styles.checkedAt}>
            Última revisión: hoy a las{' '}
            {check.checkedAt.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false })}
          </Text>
        )}
      </ScrollView>
      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          disabled={loading}
          onPress={retry}
          style={[styles.button, loading && styles.buttonDisabled]}>
          <Text style={styles.buttonText}>{loading ? 'Revisando…' : 'Revisar de nuevo'}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { width: '100%', maxWidth: 640, alignSelf: 'center', padding: 20, gap: 32 },
  header: { gap: 16, paddingTop: 72 },
  brand: { fontSize: 17, fontWeight: '700', color: colors.primary },
  title: { fontSize: 32, fontWeight: '700', color: colors.text },
  card: { backgroundColor: colors.surface, borderRadius: 16, paddingHorizontal: 16 },
  checkedAt: { fontSize: 14, color: colors.muted },
  footer: { width: '100%', maxWidth: 640, alignSelf: 'center', padding: 20 },
  button: {
    minHeight: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: colors.onPrimary, fontSize: 16, fontWeight: '700' },
});
