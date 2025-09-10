//not exacly an onboarding screen rather a break from the 3000questions long freaking questionare making the app feel more like a  HELP PARENYY GET AUTISIM APP crazzzy shiii
//

import { View, Text, Image, TouchableOpacity } from "react-native";
import React, { Component } from "react";
import { OnboardingScreenFourStyles as Styles } from "../styles/onboarding.styles";
import Animated, { FadeInUp } from "react-native-reanimated";
import { router } from "expo-router";


export class OnboardingScreen4 extends Component {
  render() {
    return (
      <View style={Styles.container}>
        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Image
            source={require("@/assets/images/sukoon.jpg")}
            style={Styles.logo}
          />
        </Animated.View>
        
        <Animated.View
          entering={FadeInUp.duration(600).delay(200)}
          style={{ flex: 1 }}
        >
          <Text style={Styles.text}>
            Over 2M kids in the USA suffer from Depression!
          </Text>
          <Text style={Styles.paratext}>
            You&#39;re not alone. We&#39;re here to help you navigate this
            journey. Around 1% of the world&#39;s population has depression spectrum
            disorder. That&#39;s more than 75,000,000 people, according to
            researched conducted by the CDC. 1 in every 100 children are
            diagnosed with depression spectrum disorder. depression prevalence has
            increased 178% since 2000.
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(1050)}
          style={Styles.nextWrapper}
        >
          <TouchableOpacity
            style={Styles.nextButton}
            onPress={() => {
              router.push("/root/onboarding/OnboardingScreen5");
            }}
            activeOpacity={0.8}
          >
            <Text style={Styles.nextBtnText}>Next</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  }
}

export default OnboardingScreen4;
