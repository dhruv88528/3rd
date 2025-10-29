import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Index from '../app/(tabs)/index';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Index />

      
      <TouchableOpacity
        onPress={() => navigation.navigate('Profile')}
        style={{
          backgroundColor: '#2D9CDB',  
          paddingVertical: 14,
          borderRadius: 8,
          marginHorizontal: 16,
          marginBottom: 20,
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 5,
          marginTop: 10,
        }}>
        <Text
          style={{
            color: '#fff',
            fontSize: 16,
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}>Go to Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
}
