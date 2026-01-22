import React from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';

const Paginator = ({ data, scrollX }: any) => {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.container}>
      {data.map((_:any, i:any) => {
        const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
        const dotWidth = scrollX.interpolate({
          inputRange,
          outputRange: [10, 29, 10],
          extrapolate: 'clamp',
        });

        const opacity = scrollX.interpolate({
          inputRange,
          outputRange: [0.3, 1, 0.3],
          extrapolate: 'clamp',
        });

        return <Animated.View style={[styles.dot, { width: dotWidth, opacity }]} key={i.toString()} />;
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#51BC7D',
    marginHorizontal:5,
  },
});

export default Paginator;
