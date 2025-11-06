import { View, Text, ScrollView, Image, ImageBackground } from 'react-native'
import React from 'react'
import tw from 'twrnc'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AntDesign, Fontisto } from '@expo/vector-icons'

const detail = () => {
  return (
  <SafeAreaView style={tw`bg-white`}>
    <ScrollView>
        <View>
            <Text style={tw`font-extrabold text-2xl mx-3`}>Detail Laporan</Text>
        </View>
        <ImageBackground source={require('@/assets/images/lampu.jpg')} style={tw`w-143  h-100 `}/>
            
       
            <View style={tw`flex-row gap-2 justify-end mx-3 mb-2 bottom-5`}>
                <View style={tw`bg-slate-200 h-10 w-10 items-center py-1 rounded-full`}>
                    <AntDesign name='like2' style={tw`text-xl`}/>
                </View>
                <View style={tw`bg-slate-200 h-10 w-10 items-center py-1 rounded-full`}>
                    <Fontisto name='favorite' style={tw`text-xl`}/>
                </View>
            </View> 

            <View>
                <Text style={tw`mx-3 text-sm font-semibold`}>Permasalahan:</Text>
                <Text style={tw`mx-3`}>Lampu Penerangan Jalan di sepanjang Jalan Taman Wijaya Kusuma 1 Cilandak Barat Jakarta Selatan Sejak Hari Senin tanggal 5 Desember 2022 hingga Malam ini Sekasa Tanggal 6 Desember 2022 kondisi MATI/Tidak Nyala dan Gelap.</Text>
            </View>

            <View>
                <Text style={tw`mx-3 text-sm font-semibold mt-5`}>Lokasi:</Text>
                <Text style={tw`mx-3`}>Jalan Taman Wijaya Kusuma 1, Gang menuju Jalan H. Mandor, Jalan Taman Wijaya Kusuma 3</Text>
            </View>

            <View>
                <Text style={tw`mx-3 text-sm font-semibold mt-5`}>Keterangan Tambahan:</Text>
                <Text style={tw`mx-3`}>Mohon di Petugas Terkai agar segera ditangani dan diperbaiki, karena kondisi Gelap dan Musim Hujan Rawan Tindak Kejahatan</Text>
            </View>
    </ScrollView>
  </SafeAreaView>
  )
}

export default detail