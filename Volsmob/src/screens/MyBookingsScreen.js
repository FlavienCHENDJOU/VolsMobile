import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator, SafeAreaView, RefreshControl } from 'react-native';
import { BASE_URL } from '../service/api';

export default function MyBookingsScreen() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    try {
      const response = await fetch(`${BASE_URL}/mes-reservations`);
      const res = await response.json();
      setBookings(res.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBookings(); }, []);

  const renderBooking = ({ item }) => (
    <View style={styles.ticket}>
      <View style={styles.ticketHeader}>
        <Text style={styles.idText}>Billet #RSV-{item.id}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Confirmé</Text>
        </View>
      </View>

      <View style={styles.routeRow}>
        <Text style={styles.city}>{item.vol?.depart}</Text>
        <Text style={styles.arrow}>✈️</Text>
        <Text style={styles.city}>{item.vol?.destination}</Text>
      </View>

      <View style={styles.detailsRow}>
        <View>
          <Text style={styles.label}>DATE</Text>
          <Text style={styles.val}>{item.vol?.date_depart}</Text>
        </View>
        <View>
          <Text style={styles.label}>PASSAGER</Text>
          <Text style={styles.val}>{item.prenom} {item.nom}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerInfo}>{item.classe} • {item.nombre_places} Place(s)</Text>
        <Text style={styles.price}>{item.vol?.prix * item.nombre_places} $</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titlePage}>Mes Voyages</Text>
      {loading ? <ActivityIndicator size="large" color="#1a2a6c" /> : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderBooking}
          contentContainerStyle={{ paddingBottom: 30 }}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={loadBookings} />}
          ListEmptyComponent={<Text style={styles.empty}>Aucun voyage trouvé.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', padding: 15 },
  titlePage: { fontSize: 24, fontWeight: 'bold', color: '#1a2a6c', marginBottom: 20, marginTop: 10 },
  ticket: { backgroundColor: '#fff', borderRadius: 15, marginBottom: 15, padding: 15, borderLeftWidth: 5, borderLeftColor: '#f0ad4e', elevation: 3 },
  ticketHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  idText: { fontSize: 12, color: '#aaa', fontWeight: 'bold' },
  statusBadge: { backgroundColor: '#d4edda', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5 },
  statusText: { color: '#155724', fontSize: 10, fontWeight: 'bold' },
  routeRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginBottom: 20 },
  city: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  arrow: { fontSize: 16, color: '#ccc' },
  detailsRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 },
  label: { fontSize: 10, color: '#999' },
  val: { fontSize: 13, fontWeight: 'bold', color: '#444' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, alignItems: 'center' },
  footerInfo: { fontSize: 12, fontStyle: 'italic', color: '#666' },
  price: { fontSize: 18, fontWeight: 'bold', color: '#1a2a6c' },
  empty: { textAlign: 'center', marginTop: 50, color: '#999' }
});