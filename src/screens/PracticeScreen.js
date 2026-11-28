import React from 'react';
import { ActivityIndicator, Pressable, StatusBar, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import { BLUE, INK, MUTED, PRACTICE_URL } from '../theme/tokens';
import styles from './styles';

export default function PracticeScreen({ checking, error, loading, onClose, onOpenPractice, onSetError, onSetLoading }) {
  return (
      <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.webPage}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <View style={styles.webHeader}>
          <Pressable onPress={onClose} style={styles.backButton} accessibilityLabel="Back to home">
            <Ionicons name="arrow-back" size={23} color={INK} />
          </Pressable>
          <View>
            <AppText style={styles.webTitle}>ExamDuo Practice</AppText>
            <AppText style={styles.webAddress}>examduo.ai</AppText>
          </View>
        </View>
        {checking ? (
          <View style={styles.webMessage}>
            <ActivityIndicator size="large" color={BLUE} />
            <AppText style={styles.webMessageTitle}>Checking your connection…</AppText>
          </View>
        ) : error ? (
          <View style={styles.webMessage}>
            <View style={styles.errorIcon}><Ionicons name="cloud-offline-outline" size={32} color={BLUE} /></View>
            <AppText style={styles.webMessageTitle}>We couldn’t load the practice page</AppText>
            <AppText style={styles.webMessageBody}>{error}</AppText>
            <Pressable onPress={onOpenPractice} style={styles.retryButton} accessibilityRole="button">
              <Ionicons name="refresh" size={18} color="#fff" />
              <AppText style={styles.retryButtonText}>Try again</AppText>
            </Pressable>
          </View>
        ) : (
          <View style={styles.webContent}>
            <WebView
              source={{ uri: PRACTICE_URL }}
              javaScriptEnabled
              domStorageEnabled
              onLoadStart={() => onSetLoading(true)}
              onLoadEnd={() => onSetLoading(false)}
              onError={() => {
                onSetLoading(false);
                onSetError('Check your internet connection and try again.');
              }}
              onHttpError={() => {
                onSetLoading(false);
                onSetError('The practice page is temporarily unavailable. Please try again.');
              }}
            />
            {loading ? (
              <View style={styles.webLoadingOverlay}>
                <ActivityIndicator size="large" color={BLUE} />
                <AppText style={styles.webMessageBody}>Loading practice…</AppText>
              </View>
            ) : null}
          </View>
        )}
      </SafeAreaView>
    );
}
