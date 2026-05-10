import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ForgotPasswordScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.backRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <AntDesign name="left" size={16} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.subtitle}>
          Select which methods you'd like to reset.
        </Text>
      </View>

      <View style={styles.methodCard}>
        <View style={styles.methodIconWrap}>
          <Ionicons name="mail-outline" size={22} color="#777777" />
        </View>
        <View style={styles.methodText}>
          <Text style={styles.methodTitle}>Email Address</Text>
          <Text style={styles.methodSubtitle}>
            Send via email address securely.
          </Text>
        </View>
      </View>

      <View style={[styles.methodCard, styles.methodCardSelected]}>
        <View style={[styles.methodIconWrap, styles.methodIconSelected]}>
          <MaterialCommunityIcons
            name="shield-key-outline"
            size={22}
            color="#6DC227"
          />
        </View>
        <View style={styles.methodText}>
          <Text style={[styles.methodTitle, styles.methodTitleSelected]}>
            2 Factor Authentication
          </Text>
          <Text style={styles.methodSubtitle}>Send via 2FA securely.</Text>
        </View>
      </View>

      <View style={styles.methodCard}>
        <View style={styles.methodIconWrap}>
          <MaterialCommunityIcons
            name="lock-outline"
            size={22}
            color="#777777"
          />
        </View>
        <View style={styles.methodText}>
          <Text style={styles.methodTitle}>Google Authenticator</Text>
          <Text style={styles.methodSubtitle}>
            Send via authenticator securely.
          </Text>
        </View>
      </View>

      <Pressable style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Reset Password</Text>
        <AntDesign name="arrow-right" size={20} color="#FFFFFF" />
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 40,
  },
  backRow: {
    marginBottom: 28,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    marginBottom: 28,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#777777",
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    gap: 14,
  },
  methodCardSelected: {
    borderColor: "#6DC227",
    backgroundColor: "#F2FAEB",
  },
  methodIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#F0F0F0",
    alignItems: "center",
    justifyContent: "center",
  },
  methodIconSelected: {
    backgroundColor: "#EEF7E4",
  },
  methodText: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: 2,
  },
  methodTitleSelected: {
    color: "#6DC227",
  },
  methodSubtitle: {
    fontSize: 12,
    color: "#777777",
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6DC227",
    borderRadius: 14,
    height: 54,
    gap: 10,
    marginTop: 8,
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
});
