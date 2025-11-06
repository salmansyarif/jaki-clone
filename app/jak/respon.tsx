import { View, Text, SafeAreaView, ScrollView, Image } from 'react-native'
import React from 'react'
import tw from 'twrnc';
import { AntDesign, Fontisto } from '@expo/vector-icons';
import { Link } from 'expo-router';

const respon = () => {
  return (
   <SafeAreaView style={tw`bg-white `}>
        <ScrollView>
            <View>
                <Text style={tw`font-extrabold text-2xl mx-5 mt-5`}>JakRespons</Text>
            </View>
            <View style={tw`bg-gray-300 w-89 h-10 mx-7 py-2 rounded-xl mt-4`}>
                <View style={tw`flex-row mx-4 gap-2`}>
                    <AntDesign name='search1' style={tw`mt-1`}/>
                    <Text style={tw``}>Nomor Laporan</Text>
                </View>
            </View>
            <View style={tw`flex-row flex-wrap justify-between gap-y-6 mx-4 mt-7`}>
  {/* Card 1 */}
  
  <View style={tw`bg-white w-[48%] rounded-xl shadow-lg`}>
    <Image source={require('@/assets/images/lampu.jpg')} style={tw`w-full h-32 rounded-t-xl`} />
    <View style={tw`bg-indigo-500 h-6 w-24 items-center justify-center rounded-xl -mt-3 self-center`}><Link href={"/jak/detail"}>
      <Text style={tw`text-white text-xs`}>Koordinasi</Text></Link>
    </View>
    <Text style={tw`mt-4 text-xs mx-3`}>No. JK2212060389</Text>
    <Text style={tw`font-bold mt-2 mx-3`}>Permasalahan: Lampu Penerangan Jalan Di</Text>
    <Text style={tw`mt-1 text-gray-600 mx-3`}>Cilendek Barat</Text>
    <View style={tw`flex-row justify-between mx-3 mt-4`}>
      <Text style={tw`text-xs text-gray-400`}>38 menit yang lalu</Text>
      <Fontisto name="favorite" style={tw`text-gray-600`} />
    </View>
  </View>

  {/* Card 2 */}
  <View style={tw`bg-white w-[48%] rounded-xl shadow-lg`}>
    <Image source={require('@/assets/images/banjir.webp')} style={tw`w-full h-32 rounded-t-xl`} />
    <View style={tw`bg-red-500 h-6 w-24 items-center justify-center rounded-xl -mt-3 self-center`}>
      <Text style={tw`text-white text-xs`}>Menunggu</Text>
    </View>
    <Text style={tw`mt-4 text-xs mx-3`}>No. JK2212060381</Text>
    <Text style={tw`font-bold mt-2 mx-3`}>Permasalahan: setiap hujan lebat selalu banjir</Text>
    <Text style={tw`mt-1 text-gray-600 mx-3`}>Setu</Text>
    <View style={tw`flex-row justify-between mx-3 mt-4`}>
      <Text style={tw`text-xs text-gray-400`}>1 Jam yang lalu</Text>
      <Fontisto name="favorite" style={tw`text-gray-600`} />
    </View>
  </View>

  {/* Card 3 */}
  <View style={tw`bg-white w-[48%] rounded-xl shadow-lg`}>
    <Image source={require('@/assets/images/lampu2.jpg')} style={tw`w-full h-32 rounded-t-xl`} />
    <View style={tw`bg-red-500 h-6 w-24 items-center justify-center rounded-xl -mt-3 self-center`}>
      <Text style={tw`text-white text-xs`}>Menunggu</Text>
    </View>
    <Text style={tw`mt-4 text-xs mx-3`}>No. JK2212060378</Text>
    <Text style={tw`font-bold mt-2 mx-3`}>Permasalahan: Lampu Penerangan Jalan Di</Text>
    <Text style={tw`mt-1 text-gray-600 mx-3`}>Duren Sawit</Text>
    <View style={tw`flex-row justify-between mx-3 mt-4`}>
      <Text style={tw`text-xs text-gray-400`}>2 Jam yang lalu</Text>
      <Fontisto name="favorite" style={tw`text-gray-600`} />
    </View>
  </View>

  {/* Card 4 */}
  <View style={tw`bg-white w-[48%] rounded-xl shadow-lg`}>
    <Image source={require('@/assets/images/phon.jpg')} style={tw`w-full h-32 rounded-t-xl`} />
    <View style={tw`bg-indigo-500 h-6 w-24 items-center justify-center rounded-xl -mt-3 self-center`}>
      <Text style={tw`text-white text-xs`}>Koordinasi</Text>
    </View>
    <Text style={tw`mt-4 text-xs mx-3`}>No. JK2212060385</Text>
    <Text style={tw`font-bold mt-2 mx-3`}>Permasalahan: Beberapa hari yang lalu saya sudah</Text>
    <Text style={tw`mt-1 text-gray-600 mx-3`}>Lenteng Agung</Text>
    <View style={tw`flex-row justify-between mx-3 mt-4`}>
      <Text style={tw`text-xs text-gray-400`}>59 menit yang lalu</Text>
      <Fontisto name="favorite" style={tw`text-gray-600`} />
    </View>
  </View>
</View>

        </ScrollView>
   </SafeAreaView>
  )
}

export default respon