import { Redirect, useRouter, type Href } from "expo-router";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Path } from "react-native-svg";

import { Screen } from "@/components/ui/screen";
import { roleHome, useAuth } from "@/lib/auth/auth-provider";
import { MOCK_ACCOUNTS } from "@/lib/auth/mock-users";
import { colors, shadows } from "@/lib/theme";

const FIELD_SPRING = { stiffness: 180, damping: 18 };

export default function LoginScreen() {
  const { status, user, login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const shakeX = useSharedValue(0);
  const submitScale = useSharedValue(1);

  const shake = () => {
    shakeX.value = withSequence(
      withTiming(-10, { duration: 70 }),
      withTiming(10, { duration: 70 }),
      withTiming(-6, { duration: 70 }),
      withTiming(6, { duration: 70 }),
      withTiming(0, { duration: 70 })
    );
  };

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));
  const submitStyle = useAnimatedStyle(() => ({
    transform: [{ scale: submitScale.value }],
  }));

  const submit = async (loginEmail: string, loginPassword: string) => {
    if (submitting) return;
    setError(null);

    if (!loginEmail.trim() || !loginPassword) {
      setError("נא למלא אימייל וסיסמה");
      shake();
      return;
    }

    setSubmitting(true);
    const result = await login(loginEmail, loginPassword);
    setSubmitting(false);

    if (result.ok) {
      router.replace(roleHome(result.user.role) as Href);
    } else {
      setError(result.error);
      shake();
    }
  };

  // Already signed in (persistent session) → straight to the role home.
  if (status === "authenticated" && user) {
    return <Redirect href={roleHome(user.role) as Href} />;
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerClassName="flex-grow items-center justify-center px-6 py-10"
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View
            entering={FadeInDown.springify()
              .stiffness(FIELD_SPRING.stiffness)
              .damping(FIELD_SPRING.damping)}
            className="mb-8 items-center"
          >
            <Text className="font-display text-5xl text-berry">ספיקיט</Text>
            <Text className="mt-2 text-center font-sans text-lg text-ink-soft">
              מתחברים וממשיכים לתרגל
            </Text>
          </Animated.View>

          <Animated.View style={shakeStyle} className="w-full max-w-md">
            <View
              className="gap-5 rounded-blob bg-paper p-8"
              style={{ boxShadow: shadows.toy }}
            >
              <Animated.View
                entering={FadeInUp.delay(150).springify()}
                className="gap-1.5"
              >
                <Text className="font-sans-bold text-base text-ink">
                  אימייל
                </Text>
                <TextInput
                  inputMode="email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  textAlign="left"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@example.com"
                  placeholderTextColor={`${colors.inkSoft}80`}
                  accessibilityLabel="אימייל"
                  className="w-full rounded-card border-2 border-cloud bg-cream/50 px-4 py-3 font-sans text-base text-ink"
                />
              </Animated.View>

              <Animated.View
                entering={FadeInUp.delay(230).springify()}
                className="gap-1.5"
              >
                <Text className="font-sans-bold text-base text-ink">
                  סיסמה
                </Text>
                <View className="relative">
                  <TextInput
                    secureTextEntry={!showPassword}
                    autoComplete="current-password"
                    autoCapitalize="none"
                    textAlign="left"
                    value={password}
                    onChangeText={setPassword}
                    accessibilityLabel="סיסמה"
                    className="w-full rounded-card border-2 border-cloud bg-cream/50 px-4 py-3 font-sans text-base text-ink"
                  />
                  <Pressable
                    onPress={() => setShowPassword((v) => !v)}
                    accessibilityRole="button"
                    accessibilityLabel={
                      showPassword ? "הסתרת סיסמה" : "הצגת סיסמה"
                    }
                    hitSlop={8}
                    className="absolute start-2 top-1/2 -translate-y-1/2 rounded-full p-2"
                  >
                    <EyeIcon off={showPassword} />
                  </Pressable>
                </View>
              </Animated.View>

              <View className="min-h-6" accessibilityLiveRegion="polite">
                {error && (
                  <Animated.Text
                    entering={FadeInDown.duration(180)}
                    className="font-sans-bold text-sm text-train"
                  >
                    {error}
                  </Animated.Text>
                )}
              </View>

              <Animated.View entering={FadeInUp.delay(310).springify()}>
                <Animated.View style={submitStyle}>
                  <Pressable
                    accessibilityRole="button"
                    disabled={submitting}
                    onPress={() => submit(email, password)}
                    onPressIn={() => {
                      submitScale.value = withSpring(0.96, FIELD_SPRING);
                    }}
                    onPressOut={() => {
                      submitScale.value = withSpring(1, FIELD_SPRING);
                    }}
                    className={`items-center rounded-full bg-berry px-8 py-3.5 ${
                      submitting ? "opacity-60" : ""
                    }`}
                    style={{ boxShadow: shadows.toySm }}
                  >
                    <Text className="font-sans-bold text-lg text-white">
                      {submitting ? "מתחברים..." : "כניסה"}
                    </Text>
                  </Pressable>
                </Animated.View>
              </Animated.View>

              {/* Demo one-tap entry */}
              <Animated.View
                entering={FadeInUp.delay(390).springify()}
                className="gap-2"
              >
                <Text className="text-center font-sans text-sm text-ink-soft">
                  חשבונות הדגמה — כניסה בלחיצה אחת
                </Text>
                <View className="flex-row flex-wrap justify-center gap-3">
                  {MOCK_ACCOUNTS.map((account) => (
                    <Pressable
                      key={account.id}
                      accessibilityRole="button"
                      disabled={submitting}
                      onPress={() => submit(account.email, account.password)}
                      className={`rounded-full bg-cloud px-5 py-2 ${
                        submitting ? "opacity-60" : ""
                      }`}
                    >
                      <Text className="font-sans-bold text-sm text-berry">
                        {account.role === "slp"
                          ? "כניסה כקלינאית"
                          : "כניסה כהורה"}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </Animated.View>
            </View>
          </Animated.View>

          <Animated.Text
            entering={FadeIn.delay(700)}
            className="mt-6 font-sans text-sm text-ink-soft"
          >
            המכשיר יישאר מחובר עד להתנתקות יזומה
          </Animated.Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke={colors.inkSoft}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" />
      <Circle cx="12" cy="12" r="2.5" />
      {off && <Path d="M4 4l16 16" />}
    </Svg>
  );
}
