import { View, Text, ScrollView, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router';
import tw from 'twrnc';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';

const lingko = () => {
  return (
    <ScrollView>
        <Image source={require('@/assets/images/jkt.jpg')} style={tw`w-full h-45 absolute`}/>
        <View style={tw`bg-white w-91 h-29 mx-6 mt-25 rounded-xl shadow-lg shadow-blue-800`}>
            <Text style={tw`mx-4 my-4 font-bold`}>Mau Kemana Hari Ini?</Text>
            <View style={tw` flex-row justify-between bg-white w-80 h-10 rounded-xl mx-5 border border-slate-500`}>
                <Text style={tw`text-xs mx-3 my-3`}>Stasiun, Halte, atau Rute Tujuan...</Text>
                <View style={tw`bg-blue-400 rounded-r-xl`}>
                <AntDesign name='search1' style={tw`text-lg my-1 mx-3`}/>
                </View>
            </View>
        </View>

        <View style={tw`mb-12`}>
            <Text style={tw`mx-4 font-extrabold my-9`}>Transportasi yang tersedia</Text>

            <View style={tw`flex-row justify-between bg-blue-100 w-91 h-25 rounded-xl mx-5 `}>
                <View style={tw`my-4`}>
                    <Text style={tw`font-extrabold text-lg mx-10`}>MRTJ</Text>
                    <Text style={tw`text-sm text-slate-600 mx-10 `}>Lihat Jadwal</Text>
                </View>
                <Image source={require('@/assets/images/kreta.png')} style={tw`w-50 h-25`}/>
            </View>

            <View style={tw`flex-row justify-between bg-blue-100 w-91 h-25 rounded-xl mx-5 mt-5 `}>
                    <View style={tw`my-4 mx-8`}>
                        <Text style={tw`font-extrabold text-lg `}>LRT Jakarta</Text>
                        <Text style={tw`text-sm text-slate-600 `}>Lihat Jadwal</Text>
                    </View>
                <Image source={require('@/assets/images/lrt.png')} style={tw`w-50 h-25`}/>

            </View>

            <View style={tw`flex-row justify-between bg-blue-100 w-91 h-25 rounded-xl mx-5 mt-5`}>
                <View style={tw`my-4 mx-8`}>
                    <Text style={tw`font-extrabold text-lg `}>Transjakarta</Text>
                    <Text style={tw`text-sm text-slate-600  `}>Lihat Jadwal</Text>
                </View>
                
                <Image source={require('@/assets/images/transjak.png')} style={tw`w-40 h-25`}/>
            </View>

            <View style={tw`flex-row justify-between bg-blue-100 w-91 h-25 rounded-xl mx-5 mt-5 `}>
                    <View style={tw`my-4 mx-8`}>
                        <Text style={tw`font-extrabold text-lg `}>Mikrotrans</Text>
                        <Text style={tw`text-sm text-slate-600 `}>Lihat Jadwal</Text>
                    </View>
                    <Image source={require('@/assets/images/micro.png')} style={tw`w-50 h-25`}/>
            </View>

            <View style={tw`flex-row justify-between bg-blue-100 w-91 h-25 rounded-xl mx-5 mt-5`}>
                <View style={tw`my-4 mx-8`}>
                    <Text style={tw`font-extrabold text-lg `}>MRTJ</Text>
                    <Text style={tw`text-sm text-slate-600  `}>Lihat Jadwal</Text>
                </View>
                
                <Image source={require('@/assets/images/kreta.png')} style={tw`w-50 h-25`}/>
            </View>
        </View>
    </ScrollView>
  )
}

export default lingko