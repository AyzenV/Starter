import { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';

const API_BASE = process.env.EXPO_PUBLIC_API_BASE || "http://10.0.2.2:3000";

export default function Home() {
  const [listings, setListings] = useState([]);
  useEffect(() => { fetch(`${API_BASE}/api/listings`).then(r=>r.json()).then(setListings).catch(()=>{}); }, []);
  return (
    <View style={{ flex:1, padding:16 }}>
      <Text style={{ fontSize:24, fontWeight:'600', marginBottom:12 }}>Explore stays</Text>
      <FlatList
        data={listings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ paddingVertical:12, borderBottomWidth:1, borderBottomColor:'#eee' }}>
            <Text style={{ fontSize:16, fontWeight:'500' }}>{item.title}</Text>
            <Text style={{ color:'#555' }}>{item.city}, {item.country} — ${(item.pricePerNight/100).toFixed(0)}/night</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
