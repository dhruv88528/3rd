import { StyleSheet, Text, View, Image, Pressable} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import EvilIcons from '@expo/vector-icons/EvilIcons';
import GlobalSection from '@/main/GlobalSection';

const Index = ({ navigation }) => {
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Pressable onPress={() => navigation.navigate('Profile')}>
      <Image source={require('@/assets/images/professional.jpeg')}
        style={{ width: 55, height: 55 , borderRadius: 28}}/>
      </Pressable>
      <View>
      <Text style={{fontWeight: 'bold', fontSize:18}}>Hello,Dhruv</Text>
      <Text style={{paddingLeft: 10}}>Today 25 Nov.</Text>
      </View>

      <EvilIcons name="search" size={40} color="black" />
      </View>
      <GlobalSection  />
    </SafeAreaView>
  )
}

export default Index

const styles = StyleSheet.create({
  container:{
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  }
})