import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, gradientFor } from '../theme';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const DEMO_EMAIL = 'demo@myskill.id';
const DEMO_PASSWORD = 'password123';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async () => {
    setError('');
    if (!email.trim() || !password) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }
    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      // RootNavigator swaps to MainTabs automatically once user is set.
    } catch (e) {
      setError(e.message || 'Gagal masuk. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <LinearGradient
            colors={gradientFor('orange')}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logo}
          >
            <Text style={styles.logoText}>MS</Text>
          </LinearGradient>

          <Text style={styles.title}>Selamat Datang Kembali</Text>
          <Text style={styles.subtitle}>
            Masuk untuk mengakses ribuan keterampilan vokasi SMK.
          </Text>

          <View style={styles.form}>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="nama@email.com"
              keyboardType="email-address"
            />
            <Input
              label="Kata Sandi"
              value={password}
              onChangeText={setPassword}
              placeholder="Masukkan kata sandi"
              secureTextEntry
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Button title="Masuk" onPress={onSubmit} loading={submitting} />

            <View style={styles.demoBox}>
              <Text style={styles.demoTitle}>Akun demo</Text>
              <Text style={styles.demoText}>
                {DEMO_EMAIL} / {DEMO_PASSWORD}
              </Text>
              <Button
                title="Gunakan akun demo"
                variant="secondary"
                onPress={fillDemo}
                style={styles.demoBtn}
              />
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Belum punya akun? </Text>
            <Pressable onPress={() => navigation.navigate('Register')} hitSlop={8}>
              <Text style={styles.link}>Daftar</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  content: {
    padding: spacing.xxl,
    paddingTop: spacing.huge,
    flexGrow: 1,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
  },
  subtitle: {
    marginTop: spacing.sm,
    fontSize: 15,
    color: colors.text2,
    lineHeight: 22,
  },
  form: {
    marginTop: spacing.xxxl,
  },
  error: {
    color: '#E5484D',
    marginBottom: spacing.md,
    fontSize: 14,
  },
  demoBox: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  demoTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
  },
  demoText: {
    marginTop: 2,
    fontSize: 14,
    color: colors.text2,
  },
  demoBtn: {
    marginTop: spacing.md,
    height: 44,
  },
  footer: {
    marginTop: spacing.xxxl,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: colors.text2,
    fontSize: 15,
  },
  link: {
    color: colors.brand,
    fontWeight: '800',
    fontSize: 15,
  },
});
