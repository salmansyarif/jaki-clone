import { View, Text, ScrollView, Image } from 'react-native'
import React from 'react'
import tw from 'twrnc';
import { SafeAreaView } from 'react-native-safe-area-context';

const lapor = () => {
  return (
    <SafeAreaView>
    <ScrollView>
      <View>
        <Image source={require('@/assets/images/!!.png')} style={tw`w-90 h-80 mx-6 my-50`}/>
      </View>
    </ScrollView>
  </SafeAreaView>
  )
}

export default lapor