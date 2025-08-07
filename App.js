import React, { useEffect, useState } from 'react';
import {

View,
Text,
FlatList,
StyleSheet,
ActivityIndicator,
SafeAreaView,
TextInput,
Image,
RefreshControl,
Switch,
Animated,
} from 'react-native';

const API_URL =
'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false';

export default function App() {
const [coins, setCoins] = useState([]);
const [loading, setLoading] = useState(true);
const [search, setSearch] = useState('');
const [refreshing, setRefreshing] = useState(false);
const [darkMode, setDarkMode] = useState(false);
const fadeAnim = useState(new Animated.Value(0))[0];

const fetchCoins = async () => {
  try {
    setLoading(true);
    const response = await fetch(API_URL);
    const data = await response.json();
    setCoins(data);
    fadeIn();
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

const fadeIn = () => {
  fadeAnim.setValue(0);
  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 600,
    useNativeDriver: true,
  }).start();
};

const onRefresh = async () => {
  setRefreshing(true);
  await fetchCoins();
  setRefreshing(false);
};

useEffect(() => {
  fetchCoins();
}, []);

const filteredCoins = coins.filter(coin =>
  coin.name.toLowerCase().includes(search.toLowerCase())
);

const themeStyles = darkMode ? darkTheme : lightTheme;

const renderItem = ({ item }) => (
  <Animated.View style={[styles.card, themeStyles.card, { opacity: fadeAnim }]}>
    <View style={styles.row}>
      <Image source={{ uri: item.image }} style={styles.logo} />
      <Text style={[styles.name, themeStyles.text]}>{item.name}</Text>
    </View>
    <Text style={[styles.price, themeStyles.text]}>${item.current_price.toFixed(2)}</Text>
  </Animated.View>
);

return (
  <SafeAreaView style={[styles.container, themeStyles.container]}>
    <View style={styles.header}>
      <Text style={[styles.title, themeStyles.text]}>CryptoXchange</Text>
      <Switch value={darkMode} onValueChange={setDarkMode} />
    </View>

    <TextInput
      placeholder="Search Cryptocurrency..."
      placeholderTextColor={darkMode ? '#888' : '#aaa'}
      style={[styles.searchBar, themeStyles.input]}
      value={search}
      onChangeText={setSearch}
    />

    {loading ? (
      <ActivityIndicator size="large" color="#00ff99" />
    ) : (
      <FlatList
        data={filteredCoins}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
    )}
  </SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  paddingTop: 50,
  paddingHorizontal: 20,
},
header: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 10,
},
title: {
  fontSize: 24,
  fontWeight: 'bold',
},
searchBar: {
  padding: 10,
  borderRadius: 10,
  marginBottom: 15,
  borderWidth: 1,
},
card: {
  padding: 15,
  borderRadius: 12,
  marginBottom: 15,
  elevation: 4,
  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowRadius: 4,
},
name: {
  fontSize: 18,
  fontWeight: '500',
},
price: {
  fontSize: 16,
  marginTop: 5,
},
logo: {
  width: 40,
  height: 40,
  marginRight: 10,
},
row: {
  flexDirection: 'row',
  alignItems: 'center',
},
});

// Theme styles
const lightTheme = StyleSheet.create({
container: {
  backgroundColor: '#f5f5f5',
},
card: {
  backgroundColor: '#ffffff',
},
text: {
  color: '#222',
},
input: {
  backgroundColor: '#fff',
  borderColor: '#ccc',
  color: '#000',
},
});

const darkTheme = StyleSheet.create({
container: {
  backgroundColor: '#121212',
},
card: {
  backgroundColor: '#1e1e1e',
},
text: {
  color: '#fff',
},
input: {
  backgroundColor: '#1e1e1e',
  borderColor: '#333',
  color: '#fff',
},
});