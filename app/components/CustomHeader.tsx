// components/CustomHeader.tsx
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import { useTheme } from '../(tabs)/_layout';
import { lightTheme, darkTheme } from '../theme'; // 👈 import themes

function Logo({ color }: { color: string }) {
  return <Text style={[styles.logoText, { color }]}>Sage</Text>;
}

export default function CustomHeader() {
  const { isDark, toggleTheme } = useTheme();
  const theme = isDark ? darkTheme : lightTheme;
  const [showMenu, setShowMenu] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const mainTabs = [
    { key: '/profile', label: 'Profile' },
    { key: '/track', label: 'Track' },
  ];

  return (
    <View style={[styles.navbar, { backgroundColor: theme.accent }]}>
      {/* Logo Left */}
      <Logo color={isDark ? theme.text : '#FFF'} />

      {/* Tabs + Menu Right */}
      <View style={styles.navTabs}>
        {mainTabs.map((tab, index) => {
          const isActive = pathname === tab.key;
          return (
            <React.Fragment key={tab.key}>
              <Pressable
                onPress={() => router.push(tab.key)}
                style={({ pressed }) => [
                  styles.navTab,
                  isActive && { backgroundColor: theme.card },
                  pressed && !isActive && styles.navTabPressed,
                ]}
              >
                <Text
                  style={[
                    styles.navTabText,
                    { color: isDark ? theme.text : '#FFF' },
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
              {index < mainTabs.length - 1 && (
                <Text
                  style={[
                    styles.separator,
                    { color: isDark ? theme.text : '#FFF' },
                  ]}
                >
                  |
                </Text>
              )}
            </React.Fragment>
          );
        })}

        <Text
          style={[styles.separator, { color: isDark ? theme.text : '#FFF' }]}
        >
          |
        </Text>

        {/* Menu Icon */}
        <TouchableOpacity
          onPress={() => setShowMenu(true)}
          style={{ marginLeft: 6 }}
        >
          <Ionicons
            name='ellipsis-vertical'
            size={22}
            color={isDark ? theme.text : '#FFF'}
          />
        </TouchableOpacity>
      </View>

      {/* Dropdown Modal */}
      <Modal
        visible={showMenu}
        transparent
        animationType='fade'
        onRequestClose={() => setShowMenu(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setShowMenu(false)}
          activeOpacity={1}
        >
          <View style={styles.dropdown}>
            {/* Dark Mode Toggle */}
            <TouchableOpacity
              style={styles.dropdownItem}
              onPress={() => {
                toggleTheme();
                setShowMenu(false);
              }}
            >
              <Ionicons
                name={isDark ? 'sunny-outline' : 'moon-outline'}
                size={20}
                color='#0C6A4D'
              />
              <Text style={styles.dropdownText}>
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </Text>
            </TouchableOpacity>

            {/* Settings */}
            <TouchableOpacity
              style={styles.dropdownItem}
              onPress={() => {
                setShowMenu(false);
                router.push('/settings');
              }}
            >
              <Ionicons name='settings-outline' size={20} color='#0C6A4D' />
              <Text style={styles.dropdownText}>Settings</Text>
            </TouchableOpacity>

            {/* Logout */}
            <TouchableOpacity
              style={styles.dropdownItem}
              onPress={() => {
                setShowMenu(false);
                // 👉 handle logout logic here
              }}
            >
              <Ionicons name='log-out-outline' size={20} color='#0C6A4D' />
              <Text style={styles.dropdownText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  logoText: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 1,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 3,
    minHeight: 70,
  },
  navTabs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navTab: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  navTabPressed: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  navTabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  separator: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  dropdown: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingVertical: 8,
    width: 180,
    marginTop: 70,
    marginRight: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#0C6A4D',
    fontWeight: '500',
  },
});
