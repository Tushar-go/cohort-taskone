import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Link } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import YelpLogo from "../components/YelpLogo";

export default function SignInScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <YelpLogo size={60} color="#6DC227" />
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>
          Let's experience the joy of telecare AI.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Email Address</Text>
        <View style={styles.inputWrapper}>
          <Ionicons
            name="mail-outline"
            size={20}
            color="#AAAAAA"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="example@gmail.com"
            placeholderTextColor="#AAAAAA"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={styles.label}>Password</Text>
        <View style={styles.inputWrapper}>
          <MaterialCommunityIcons
            name="lock-outline"
            size={20}
            color="#AAAAAA"
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Enter your password..."
            placeholderTextColor="#AAAAAA"
            secureTextEntry
          />
          <Ionicons name="eye-off-outline" size={20} color="#AAAAAA" />
        </View>

        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Sign In</Text>
          <AntDesign name="arrow-right" size={20} color="#FFFFFF" />
        </Pressable>

        <View style={styles.socialRow}>
          <View style={styles.socialButton}>
            <EvilIcons name="sc-facebook" size={28} color="#1A1A1A" />
          </View>
          <View style={styles.socialButton}>
            <AntDesign name="google" size={22} color="#1A1A1A" />
          </View>
          <View style={styles.socialButton}>
            <Entypo name="instagram" size={22} color="#1A1A1A" />
          </View>
        </View>

        <View style={styles.footerLinks}>
          <Text style={styles.footerText}>
            Don't have an account?{" "}
            <Link href="/sign-up" style={styles.link}>
              Sign Up.
            </Link>
          </Text>
          <Link href="/forgot-password" style={[styles.link, { marginTop: 6 }]}>
            Forgot your password?
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 36,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1A1A1A",
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: "#777777",
    marginTop: 6,
    textAlign: "center",
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1A1A1A",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#1A1A1A",
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6DC227",
    borderRadius: 14,
    height: 54,
    gap: 10,
    marginTop: 4,
    shadowColor: "#6DC227",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginTop: 28,
  },
  socialButton: {
    width: 52,
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  footerLinks: {
    alignItems: "center",
    marginTop: 24,
  },
  footerText: {
    fontSize: 13,
    color: "#777777",
  },
  link: {
    fontSize: 13,
    color: "#6DC227",
    fontWeight: "600",
  },
});
