import { View, Text, ScrollView, Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import tw from 'twrnc';

const notif = () => {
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

export default notif