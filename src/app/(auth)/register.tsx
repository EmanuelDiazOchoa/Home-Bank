import { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { Link, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";
import { showAlert } from "../../utils/appAlert";
import { EMAIL_RE } from "../../utils/validation";

export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const signUp = useAuthStore((state) => state.signUp);
  const router = useRouter();
  const { theme } = useThemeStore();

  async function handleRegister() {
    if (loading) return;
    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password) {
      showAlert("Error", "Completá todos los campos");
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      showAlert("Error", "Ingresá un email válido");
      return;
    }
    if (password.length < 6) {
      showAlert("Error", "La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setLoading(true);
    const { error, needsConfirmation } = await signUp(cleanEmail, password, cleanName);
    setLoading(false);

    if (error) {
      showAlert("Error al registrarse", error);
    } else if (needsConfirmation) {
      showAlert(
        "Revisá tu email 📩",
        "Te enviamos un link de confirmación. Confirmalo y después iniciá sesión.",
        [{ text: "Ir a iniciar sesión", onPress: () => router.replace("/login") }]
      );
    } else {
      router.replace("/home");
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.background }}
      behavior="padding"
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.logoBox, { backgroundColor: theme.primary }]}>
          <Ionicons name="business" size={32} color="#fff" />
        </View>

        <Text style={[styles.title, { color: theme.text }]}>Crear cuenta</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Sumate a Home Bank en menos de un minuto
        </Text>

        <TextInput
          style={[styles.input, { borderColor: theme.border, color: theme.text, backgroundColor: theme.surface }]}
          placeholder="Nombre completo"
          placeholderTextColor={theme.textSecondary}
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
          autoComplete="name"
          textContentType="name"
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current?.focus()}
        />
        <TextInput
          ref={emailRef}
          style={[styles.input, { borderColor: theme.border, color: theme.text, backgroundColor: theme.surface }]}
          placeholder="Email"
          placeholderTextColor={theme.textSecondary}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          keyboardType="email-address"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />

        <View
          style={[
            styles.passwordBox,
            { borderColor: theme.border, backgroundColor: theme.surface },
          ]}
        >
          <TextInput
            ref={passwordRef}
            style={[styles.passwordInput, { color: theme.text }]}
            placeholder="Contraseña"
            placeholderTextColor={theme.textSecondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="go"
            onSubmitEditing={handleRegister}
          />
          <TouchableOpacity
            onPress={() => setShowPassword((v) => !v)}
            accessibilityRole="button"
            accessibilityLabel={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={theme.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={handleRegister}
          disabled={loading}
          accessibilityRole="button"
          accessibilityLabel="Crear cuenta"
        >
          <Text style={styles.buttonText}>{loading ? "Creando..." : "Crear cuenta"}</Text>
        </TouchableOpacity>

        <Link href="/login" style={styles.link}>
          <Text style={{ color: theme.textSecondary }}>
            ¿Ya tenés cuenta? <Text style={{ color: theme.primary, fontWeight: "600" }}>Ingresá</Text>
          </Text>
        </Link>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24 },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 18,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 6 },
  subtitle: { fontSize: 14, textAlign: "center", marginBottom: 36 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
  },
  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  passwordInput: { flex: 1, paddingVertical: 14, fontSize: 16 },
  button: {
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { marginTop: 24, alignSelf: "center" },
});