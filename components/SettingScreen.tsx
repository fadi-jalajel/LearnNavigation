import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface SettingItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showArrow?: boolean;
  rightComponent?: React.ReactNode;
}

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  title,
  subtitle,
  onPress,
  showArrow = true,
  rightComponent,
}) => {
  const content = (
    <View style={styles.settingItem}>
      <View style={styles.settingItemLeft}>
        <View style={styles.settingIconContainer}>
          <Ionicons name={icon} size={22} color="#3B82F6" />
        </View>
        <View style={styles.settingItemText}>
          <Text style={styles.settingItemTitle}>{title}</Text>
          {subtitle && (
            <Text style={styles.settingItemSubtitle}>{subtitle}</Text>
          )}
        </View>
      </View>
      {rightComponent ||
        (showArrow && (
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        ))}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

export default function SettingScreen() {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const [biometricAuth, setBiometricAuth] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingItemLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons
                    name="notifications-outline"
                    size={22}
                    color="#3B82F6"
                  />
                </View>
                <View style={styles.settingItemText}>
                  <Text style={styles.settingItemTitle}>
                    Push Notifications
                  </Text>
                  <Text style={styles.settingItemSubtitle}>
                    Receive push notifications
                  </Text>
                </View>
              </View>
              <Switch
                value={pushNotifications}
                onValueChange={setPushNotifications}
                trackColor={{ false: "#E5E7EB", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View style={styles.settingItem}>
              <View style={styles.settingItemLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="mail-outline" size={22} color="#3B82F6" />
                </View>
                <View style={styles.settingItemText}>
                  <Text style={styles.settingItemTitle}>
                    Email Notifications
                  </Text>
                  <Text style={styles.settingItemSubtitle}>
                    Receive email updates
                  </Text>
                </View>
              </View>
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
                trackColor={{ false: "#E5E7EB", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <SettingItem
              icon="notifications-circle-outline"
              title="Notification Settings"
              subtitle="Customize notification preferences"
            />
          </View>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingItemLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="moon-outline" size={22} color="#3B82F6" />
                </View>
                <View style={styles.settingItemText}>
                  <Text style={styles.settingItemTitle}>Dark Mode</Text>
                  <Text style={styles.settingItemSubtitle}>
                    Switch to dark theme
                  </Text>
                </View>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: "#E5E7EB", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <SettingItem
              icon="color-palette-outline"
              title="Theme Color"
              subtitle="Blue"
            />
            <SettingItem
              icon="text-outline"
              title="Font Size"
              subtitle="Medium"
            />
          </View>
        </View>

        {/* Data & Sync */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & Sync</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingItemLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons name="sync-outline" size={22} color="#3B82F6" />
                </View>
                <View style={styles.settingItemText}>
                  <Text style={styles.settingItemTitle}>Auto Sync</Text>
                  <Text style={styles.settingItemSubtitle}>
                    Automatically sync data
                  </Text>
                </View>
              </View>
              <Switch
                value={autoSync}
                onValueChange={setAutoSync}
                trackColor={{ false: "#E5E7EB", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <SettingItem
              icon="cloud-download-outline"
              title="Sync Frequency"
              subtitle="Every hour"
            />
            <SettingItem
              icon="trash-outline"
              title="Clear Cache"
              subtitle="Free up storage space"
            />
            <SettingItem
              icon="download-outline"
              title="Data Usage"
              subtitle="View data statistics"
            />
          </View>
        </View>

        {/* Security */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingItemLeft}>
                <View style={styles.settingIconContainer}>
                  <Ionicons
                    name="finger-print-outline"
                    size={22}
                    color="#3B82F6"
                  />
                </View>
                <View style={styles.settingItemText}>
                  <Text style={styles.settingItemTitle}>Biometric Auth</Text>
                  <Text style={styles.settingItemSubtitle}>
                    Use fingerprint or face ID
                  </Text>
                </View>
              </View>
              <Switch
                value={biometricAuth}
                onValueChange={setBiometricAuth}
                trackColor={{ false: "#E5E7EB", true: "#3B82F6" }}
                thumbColor="#FFFFFF"
              />
            </View>
            <SettingItem
              icon="lock-closed-outline"
              title="Change Password"
              subtitle="Update your password"
            />
            <SettingItem
              icon="shield-checkmark-outline"
              title="Two-Factor Authentication"
              subtitle="Add extra security"
            />
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon="information-circle-outline"
              title="App Version"
              subtitle="1.0.0"
              showArrow={false}
            />
            <SettingItem
              icon="document-text-outline"
              title="Terms of Service"
            />
            <SettingItem icon="lock-closed-outline" title="Privacy Policy" />
            <SettingItem icon="help-circle-outline" title="Help & Support" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1F2937",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6B7280",
    paddingHorizontal: 20,
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    borderRadius: 12,
    overflow: "hidden",
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  settingItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  settingItemText: {
    flex: 1,
  },
  settingItemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  settingItemSubtitle: {
    fontSize: 13,
    color: "#6B7280",
  },
});
