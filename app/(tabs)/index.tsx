import { Image, StyleSheet, Platform, ScrollView, View, Text } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import tw from 'twrnc';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Entypo, FontAwesome5, FontAwesome6, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <SafeAreaView style={tw`bg-white`}>
       <ScrollView>
        {/* atas */}
          <View style={tw`flex-row justify-between`}>
              <Image source={require('@/assets/images/jaki2.png')} style={tw`w-16 h-8 mx-4`}/>
              <View style={tw`flex-row gap-3 mx-5`}>
                <MaterialCommunityIcons name='line-scan' style={tw`text-2xl text-sky-900`}/>
                <AntDesign name='customerservice' style={tw`text-2xl text-sky-900`}/>
              </View>
          </View>
        {/* end */}
          
          {/* button JackOne Pay */}
          <View style={tw`flex-row mt-2`}>
            <Image source={require('@/assets/images/mrah.png')} style={tw`my-5 mx-2 w-93 h-39 `}/>
            <Image source={require('@/assets/images/mrah.png')} style={tw`my-5 mx-2 w-93 h-39`}/>
          </View>
          <View style={tw`py-2 `}>
            <View style={tw` w-95 h-13 shadow-lg mx-3 rounded-xl bg-white`}>
                <View style={tw`flex-row gap-3 my-auto mx-3`}>
                  <Text style={tw`font-bold`}>JackOne Pay</Text>
                    <View style={tw`bg-blue-200 w-24 h-6 items-center  rounded-2xl py-1`}>
                      <Text style={tw` font-bold text-xs text-blue-800 `}>Belum Aktif</Text>
                    </View>
                    <MaterialIcons name='arrow-forward-ios' style={tw`mx-34 mt-1 text-blue-950`}/>
                </View>            
            </View>
          </View>
          {/* button end JackOne Pay */}


          {/* menu start */} 
        <View style={tw`flex-row flex-wrap gap-2 justify-evenly mt-6`}>
              {/* 1 */}
              <Link href={"/+not-found"}>
              <View>
                <View style={tw`w-14 h-14 py-3 items-center shadow-lg mx-3 shadow-blue-950 rounded-3xl bg-white`}>
                  <FontAwesome6 name='computer' style={tw`text-2xl text-blue-950 `}/>
                </View>
                <Text style={tw`text-center mt-3 mb-5`}>JakWarta</Text>
              </View>
</Link>
              {/* 2 */}
              <Link href={"/jak/respon"}>
                <View>
                  <View style={tw`w-14 h-14 py-3 items-center shadow-lg mx-3 shadow-blue-950 rounded-3xl bg-white`}>
                    <MaterialIcons name='report' style={tw`text-3xl text-blue-950 `}/>
                  </View>
                  <Text style={tw`text-center mt-3 mb-5`}>JakRespons</Text>
                </View>




                
              </Link>

            {/* 3 */}
            <Link href={"/+not-found"}>
            <View>
                <View style={tw`w-14 h-14 py-3 items-center shadow-lg mx-3 shadow-blue-950 rounded-3xl bg-white`}>
                  <MaterialCommunityIcons name='food' style={tw`text-2xl text-blue-950 `}/>
                </View>
                <Text style={tw`text-center mt-3 mb-`}>JakPangan</Text>
              </View>
</Link>
            {/* 4 */}
            <Link href={"/jak/lingko"}>
              <View>
                <View style={tw`w-14 h-14 py-3 items-center shadow-lg mx-3 shadow-blue-950 rounded-3xl bg-white`}>
                  <FontAwesome5 name='train' style={tw`text-2xl text-blue-950 `}/>
                </View>
                <Text style={tw`text-center mt-3 mb-5`}>JakLingko</Text>
              </View>
            </Link>

              {/* 5 */}
              <Link href={"/+not-found"} >
              <View>
                <View style={tw`w-14 h-14 py-3 items-center shadow-lg shadow-blue-950 mx-3 rounded-3xl bg-white`}>
                  <MaterialIcons name='wifi-calling-3' style={tw`text-2xl text-blue-950 `}/>
                </View>
                <Text style={tw`text-center mt-3 mb-5`}>JakSiaga</Text>
              </View>
              </Link>
              {/* 6 */}
              <Link href={"/+not-found"} >
              <View>
                <View style={tw`w-14 h-14 py-3 items-center shadow-lg shadow-blue-950 mx-3 rounded-3xl bg-white`}>
                  <MaterialIcons name='wifi-off' style={tw`text-2xl text-blue-950 `}/>
                </View>
                <Text style={tw`text-center mt-3 mb-5`}>JakWifi</Text>
              </View>
              </Link>
<Link href={"/+not-found"}>
              {/* 7 */}
              <View>
                <View style={tw`w-14 h-14 py-3 items-center shadow-lg shadow-blue-950 mx-3 rounded-3xl bg-white`}>
                  <FontAwesome5 name='gas-pump' style={tw`text-2xl text-blue-950 `}/>
                </View>
                <Text style={tw`text-center mt-3 mb-5`}>JakEmisi</Text>
              </View>
</Link>
              {/* 8 */}
              <Link href={"/+not-found"}>
              <View>
                <View style={tw`w-14 h-14 py-2 items-center shadow-lg shadow-blue-950 mx-3 rounded-3xl bg-white`}>
                  <Entypo name='grid' style={tw`text-4xl text-blue-950 `}/>
                </View>
                <Text style={tw`text-center mt-3 mb-5`}>Lainnya</Text>
              </View>
              
              </Link>
         </View>
        {/* menu end */} 

   
        <View style={tw`bg-gray-100 h-4 `}/>

        <View>
            <Text style={tw`font-bold text-xl mx-3 mt-6`}>Ruang Ketiga</Text>
            <Text style={tw` mx-3 mt-2 text-gray-500`}>Jelajahi ruang publik favoritmu di Jakarta</Text>

            <View style={tw` mx-3 h-50 w-97 mb-9 py-2 pb-5 rounded-2xl border border-gray-400 mt-7 `}>
              <View style={tw`mt-3 flex-row `}>
                <Image source={require('@/assets/images/tebet.jpg')} style={tw`w-25 h-40 mx-3 `}/>
                <View style={tw`mt-3`}>
                  <Text style={tw`font-bold text-lg`}>Tebet Eco Park</Text>
                  <Text style={tw`text-gray-700`}>Nikmati asyiknya jalan-jalan di taman </Text>
                  <Text style={tw`text-gray-700`}>berkonsep ekologi, rekreasi, dan edukasi.</Text>
                </View>
              </View>
            </View>
        </View>

        <View>
  <View style={tw`flex-row justify-between `}>
    <Text style={tw`font-bold text-xl mx-3 mt-6`}>Jakarta Tanggap Covid-19</Text>
    <Text style={tw`font-extrabold text-sm mx-3 mt-6 text-blue-700 mt-7`}>Lihat Semua</Text>
  </View>
  <Text style={tw`mx-3 mt-2 text-gray-500`}>
    Tetap aman, sehat, dan produktif selama masa pandemi Covid-19
  </Text>

  <View style={tw`flex-wrap flex-row justify-between mx-3 mt-3`}>
    {/* Card 1 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/vaksin.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold`}>Vaksinasi COVID-19</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>Daftar dan cek jadwal vaksinasi Covid-19</Text>
      </View>
    </View>

    {/* Card 2 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/suntik.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold`}>Data Cakupan Vaksin</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>Cek Dasbor Cakupan Vaksinasi Wilayah</Text>
      </View>
    </View>

    {/* Card 3 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/bed.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold text-xs`}>Ketersediaan Tempat Tidur</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>
          Untuk pasien Covid-19 dan non-Covid-19
        </Text>
      </View>
    </View>

    {/* Card 4 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/cekap.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold`}>Tes Mandiri</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>
          Tes Corona Likelihood Metric (CLM)
        </Text>
      </View>
    </View>
  </View>
</View>


<View style={tw`mt-7`}>
  <View style={tw`flex-row justify-between`}>
    <Text style={tw`font-bold text-xl mx-3 mt-6`}>Plus Jakarta</Text>
    <Text style={tw`font-extrabold text-sm mx-3 mt-6 text-blue-700 mt-7`}>Lihat Semua</Text>
  </View>
  <Text style={tw`mx-3 mt-2 text-gray-500`}>
    Wadah penggerak kolaborasi, ciptakan dampak positif bagi semua
  </Text>

  <View style={tw`flex-wrap flex-row justify-between mx-3 mt-3`}>
    {/* Card 1 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/search.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold`}>Kota Kolaborasi</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>
          Temukan kolaborasi antarelemen di Jakarta
        </Text>
      </View>
    </View>

    {/* Card 2 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/consul.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold`}>Kata Kota</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>
          Media berbagi cerita & gagasan tentang Jakarta
        </Text>
      </View>
    </View>

    {/* Card 3 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/announ.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold`}>Media</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>
          Berbagai rekam jejak kolaborasi Plus Jakarta
        </Text>
      </View>
    </View>

    {/* Card 4 */}
    <View style={tw`bg-white w-[48%] rounded-xl shadow-lg mb-4`}>
      <Image source={require('@/assets/images/baju.jpg')} style={tw`w-full h-40 rounded-t-xl`} />
      <View style={tw`p-3`}>
        <Text style={tw`font-bold`}>Merchandise</Text>
        <Text style={tw`text-center mt-1 text-gray-500`}>
          Koleksi merchandise khas Plus Jakarta di sini!
        </Text>
      </View>
    </View>
  </View>
</View>

       </ScrollView>
    </SafeAreaView>
  );
}



