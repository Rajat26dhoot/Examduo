import React from 'react';
import { Image, Pressable, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import AppText from './AppText';
import styles from '../screens/styles';

function CourseThumbnail() {
  return (
    <Image source={require('../../assets/tx.png')} style={styles.courseArt} resizeMode="cover" />
  );
}

export default function CourseCard({ course, onEnroll }) {
  return (
    <View style={styles.courseCard}>
      <CourseThumbnail />
      <View style={styles.courseInfo}>
        <AppText numberOfLines={1} style={styles.courseTitle}>{course.title}</AppText>
        <View style={styles.dateLine}>
          <Feather name="calendar" size={13} color="#909090" />
          <AppText style={styles.courseDate}>{course.start}</AppText>
        </View>
        <View style={styles.priceLine}>
          <AppText style={styles.price}>{course.price}</AppText>
          <AppText style={styles.oldPrice}>{course.oldPrice}</AppText>
          <AppText style={styles.discount}>{course.discount}</AppText>
        </View>
      </View>
      <Pressable onPress={onEnroll} style={styles.smallEnroll} accessibilityRole="button">
        <AppText style={styles.smallEnrollText}>Enroll</AppText>
      </Pressable>
    </View>
  );
}

