import React, { useEffect, useState, useCallback } from 'react';
import { 
  StyleSheet, Text, View, FlatList, ActivityIndicator, 
  TouchableOpacity, SafeAreaView, Alert, RefreshControl 
} from 'react-native';
import { apiService } from '../service/api';

export default function HomeScreen({ navigation }) {
  const [isLoading, setLoading] = useState(true);
  const [isRefreshing, setRefreshing] = useState(false); // Pour le "Pull to refresh"
  const [vols, setVols] = useState([]);

  const loadVols = async () => {
    try {
      const data = await apiService.getVols();
      const flights = data.data || data; 
      setVols(flights || []);
    } catch (error) {
      console.error(error);
      Alert.alert("Erreur", "Impossible de charger les vols. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadVols();
  }, []);

  // Fonction pour rafraîchir manuellement
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadVols();
  }, []);

  const renderFlightItem = ({ item, index }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.badgeContainer}>
             <Text style={styles.badge}>{item.classe}</Text>
        </View>
        <Text style={styles.indexText}>Vol #{index + 1}</Text>
      </View>

      <View style={styles.routeContainer}>
        <View style={styles.cityBlock}>
            <Text style={styles.cityText}>{item.depart}</Text>
            <Text style={styles.subCity}>Départ</Text>
        </View>
        <Text style={styles.planeIcon}>➔</Text>
        <View style={styles.cityBlock}>
            <Text style={styles.cityText}>{item.destination}</Text>
            <Text style={styles.subCity}>Arrivée</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoText}>📅 {item.date_depart}</Text>
        <Text style={styles.infoText}>🕒 {item.heure_depart}</Text>
      </View>

      <View style={styles.footer}>
        <View>
            <Text style={styles.priceLabel}>Prix par personne</Text>
            <Text style={styles.priceText}>{item.prix} $</Text>
        </View>
        <TouchableOpacity 
            style={styles.btn} 
            onPress={() => navigation.navigate('Booking', { vol: item })}
        >
            <Text style={styles.btnText}>Réserver</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {isLoading ? (
        <View style={styles.center}>
            <ActivityIndicator size="large" color="#007bff" />
            <Text style={{marginTop: 10, color: '#666'}}>Recherche des vols...</Text>
        </View>
      ) : (
        <FlatList
          data={vols}
          keyExtractor={(item) => item.id ? item.id.toString() : Math.random().toString()}
          renderItem={renderFlightItem}
          contentContainerStyle={{ paddingVertical: 10 }}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} colors={['#007bff']} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>Aucun vol disponible pour le moment.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { 
    backgroundColor: '#ffffff', 
    padding: 16, 
    marginHorizontal: 15, 
    marginVertical: 8, 
    borderRadius: 15, 
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  badgeContainer: { backgroundColor: '#eef2ff', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  badge: { color: '#007bff', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  indexText: { color: '#adb5bd', fontSize: 12 },
  
  routeContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 15 },
  cityBlock: { flex: 1, alignItems: 'center' },
  cityText: { fontSize: 18, fontWeight: 'bold', color: '#212529' },
  subCity: { fontSize: 10, color: '#6c757d', textTransform: 'uppercase' },
  planeIcon: { fontSize: 20, color: '#dee2e6', marginHorizontal: 10 },

  infoRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 10,
    marginBottom: 15 
  },
  infoText: { color: '#495057', fontSize: 13, fontWeight: '500' },
  
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceLabel: { fontSize: 10, color: '#6c757d' },
  priceText: { fontSize: 22, fontWeight: 'bold', color: '#28a745' },
  
  btn: { backgroundColor: '#007bff', paddingHorizontal: 25, paddingVertical: 12, borderRadius: 10 },
  btnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 14 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#adb5bd', fontSize: 16 }
});

