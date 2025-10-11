import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Rect, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#FFFFFF', '#F8F6FF']}
        style={styles.backgroundGradient}
      >
        <View style={styles.decorativeElements}>
          <View style={[styles.ellipse, styles.ellipse13]} />
          <View style={[styles.ellipse, styles.ellipse14]} />
          <View style={[styles.ellipse, styles.ellipse11]} />
          <View style={[styles.ellipse, styles.ellipse12]} />
        </View>

        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <Text style={styles.buildText}>Build</Text>
            <Text style={styles.brillianceText}>Brilliance</Text>
          </View>

          <View style={styles.buttonContainer}>
            <LinearGradient
              colors={['#8B78FF', '#5451D6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Get Started</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>

          <View style={styles.paginationContainer}>
            <Svg width="45" height="5" viewBox="0 0 45 5">
              <Defs>
                <SvgLinearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0" stopColor="#8B78FF" />
                  <Stop offset="1" stopColor="#5451D6" />
                </SvgLinearGradient>
              </Defs>
              <Rect width="25" height="5" rx="2.5" fill="url(#grad1)" />
              <Rect opacity="0.4" x="30" width="5" height="5" rx="2.5" fill="url(#grad1)" />
              <Rect opacity="0.4" x="40" width="5" height="5" rx="2.5" fill="url(#grad1)" />
            </Svg>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backgroundGradient: {
    flex: 1,
    position: 'relative',
  },
  decorativeElements: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  ellipse: {
    position: 'absolute',
    borderRadius: 9999,
  },
  ellipse13: {
    width: 340,
    height: 340,
    backgroundColor: '#6652FF',
    opacity: 0.3,
    top: -100,
    left: -50,
  },
  ellipse14: {
    width: 340,
    height: 340,
    backgroundColor: '#6C5CFF',
    opacity: 0.3,
    top: -80,
    right: -100,
  },
  ellipse11: {
    width: 340,
    height: 340,
    backgroundColor: '#5945FB',
    opacity: 0.25,
    bottom: -150,
    left: -80,
  },
  ellipse12: {
    width: 282,
    height: 282,
    backgroundColor: '#AAA2FF',
    opacity: 0.25,
    bottom: -100,
    right: -60,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
    zIndex: 1,
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  buildText: {
    fontSize: 64,
    fontWeight: '700',
    color: '#5451D6',
    opacity: 0.6,
    letterSpacing: -1.5,
    marginBottom: -10,
  },
  brillianceText: {
    fontSize: 64,
    fontWeight: '700',
    color: '#5451D6',
    letterSpacing: -1.5,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 295,
    marginBottom: 40,
  },
  buttonGradient: {
    borderRadius: 15,
    elevation: 10,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  paginationContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
});
