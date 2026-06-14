import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, getWellnessColor, typography } from '../theme';

/**
 * WellnessRing — the app's signature visual motif.
 * A circular progress ring (à la activity ring) that frames a pet's photo
 * and communicates an at-a-glance health score. Ring color shifts from
 * teal/green (healthy) through warm orange (monitor) to red (needs care),
 * tying the "trust & health" and "warmth" goals into one element.
 *
 * Used on: pet cards (Home), and the diagnosis result hero (BreedResult).
 */
export default function WellnessRing({
  score = 0,
  size = 88,
  strokeWidth = 5,
  image,
  showLabel = false,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, score)) / 100;
  const strokeDashoffset = circumference * (1 - progress);
  const ringColor = getWellnessColor(score);
  const imageSize = size - strokeWidth * 4;

  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          {/* Track */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={colors.borderSoft}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={ringColor}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>
        {image ? (
          <Image
            source={{ uri: image }}
            style={[
              styles.image,
              {
                width: imageSize,
                height: imageSize,
                borderRadius: imageSize / 2,
                top: (size - imageSize) / 2,
                left: (size - imageSize) / 2,
              },
            ]}
          />
        ) : (
          <View
            style={[
              styles.scoreBubble,
              {
                width: imageSize,
                height: imageSize,
                borderRadius: imageSize / 2,
                top: (size - imageSize) / 2,
                left: (size - imageSize) / 2,
                backgroundColor: colors.primaryLight,
              },
            ]}
          >
            <Text style={[typography.cardTitle, { color: colors.primary }]}>{score}</Text>
          </View>
        )}
      </View>
      {showLabel && (
        <Text style={[typography.caption, { color: ringColor, marginTop: 4 }]}>
          {score}% wellness
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    position: 'absolute',
    resizeMode: 'cover',
  },
  scoreBubble: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
