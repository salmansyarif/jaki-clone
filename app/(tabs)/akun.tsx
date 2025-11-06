import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import tw from 'twrnc';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Entypo, Ionicons, MaterialIcons } from '@expo/vector-icons';

const akun = () => {
  return (
   <SafeAreaView >
    <ScrollView>
        <View style={tw`bg-white`}>
            <View>
                <Text style={tw`mx-7 font-bold text-xl mt-3`}>Akun</Text>
            </View>

            <View style={tw`flex-row justify-between mx-3 mt-7 border-b border-slate-200 pb-4`}>
                <View style={tw`flex-row mx-4 gap-3 `}>
                    <Ionicons name='stats-chart' style={tw`text-lg text-slate-400`}/>
                    <Text style={tw`text-lg text-slate-700`}>Statistik Laporan</Text>               
                </View>
                <MaterialIcons name='arrow-forward-ios' style={tw`text-sm text-slate-700 my-1`}/>
            </View>

            <View style={tw`flex-row justify-between mx-3 mt-3 pb-4`}>
                <View style={tw`flex-row mx-4 gap-3 `}>
                    <Ionicons name='settings' style={tw`text-lg text-slate-400`}/>
                    <Text style={tw`text-lg text-slate-700`}>Pengaturan Akun</Text>               
                </View>
                <MaterialIcons name='arrow-forward-ios' style={tw`text-sm text-slate-700 my-1`}/>
            </View>
        </View>

        <View style={tw`bg-white mt-3`}>
            <View>
                <Text style={tw`mx-7 font-bold text-xl mt-3`}>Tentang</Text>
            </View>

            <View style={tw`flex-row justify-between mx-3 mt-7 border-b border-slate-200 pb-4`}>
                <View style={tw`flex-row mx-4 gap-3 `}>
                    <AntDesign name='infocirlce' style={tw`text-lg text-slate-400`}/>
                    <Text style={tw`text-lg text-slate-700`}>Tentang Aplikasi JAKI</Text>               
                </View>
                <MaterialIcons name='arrow-forward-ios' style={tw`text-sm text-slate-700 my-1`}/>
            </View>

            <View style={tw`flex-row justify-between mx-3 border-b border-slate-200 mt-3 pb-4`}>
                <View style={tw`flex-row mx-4 gap-3 `}>
                    <Entypo name='flag' style={tw`text-lg text-slate-400`}/>
                    <Text style={tw`text-lg text-slate-700`}>Syarat dan Ketentuan</Text>               
                </View>
                <MaterialIcons name='arrow-forward-ios' style={tw`text-sm text-slate-700 my-1`}/>
            </View>

            <View style={tw`flex-row justify-between mx-3 mt-3 pb-4`}>
                <View style={tw`flex-row mx-4 gap-3 `}>
                    <MaterialIcons name='privacy-tip' style={tw`text-lg text-slate-400`}/>
                    <Text style={tw`text-lg text-slate-700`}>Kebijakan Privasi</Text>               
                </View>
                <MaterialIcons name='arrow-forward-ios' style={tw`text-sm text-slate-700 my-1`}/>
            </View>
        </View>

        <View style={tw`bg-white mt-7 w-90 h-14 mx-6 rounded-xl border border-red-800`}>
            <Text style={tw`text-center my-3 font-extrabold text-lg text-red-700`}>KELUAR</Text>
        </View>

    </ScrollView>
   </SafeAreaView>
  )
}

export default akun