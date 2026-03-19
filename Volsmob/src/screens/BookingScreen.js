import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert, SafeAreaView, KeyboardAvoidingView, Image } from 'react-native';
import { BASE_URL } from '../service/api';

export default function BookingScreen({ route, navigation }) {
  const { vol } = route.params; 
  
  const [form, setForm] = useState({
    nom: '', 
    prenom: '',
    telephone: '',
    classe: 'Économique', 
    nombre_places: '1',
    paiement: '' 
  });

  const handleBooking = async () => {
    if (!form.nom || !form.prenom || !form.telephone || !form.paiement) {
      Alert.alert("Attention", "Veuillez remplir tous les champs et choisir un mode de paiement.");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/reserver-mobile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...form, 
          vol_id: vol.id,
           email: 'user@test.com' 
        }), 
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        Alert.alert("Succès ✅", "Réservation confirmée !", [
          { text: "OK", onPress: () => navigation.navigate('Home') }
        ]);
      } else {
        Alert.alert("Erreur", data.message || "Problème lors de la réservation");
      }
    } catch (error) {
      Alert.alert("Erreur réseau", "Connexion au serveur impossible.");
    }
  };



  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <View style={styles.headerCard}>
            <Text style={styles.headerTitle}>✈️ Confirmation de vol</Text>
            <View style={styles.routeInfo}>
                <Text style={styles.cityText}>{vol.depart}</Text>
                <Text style={styles.planeIcon}>➔</Text>
                <Text style={styles.cityText}>{vol.destination}</Text>
            </View>
            <Text style={styles.headerSub}>Vol n°{vol.id} | {vol.date_depart} à {vol.heure_depart}</Text>
          </View>

          
          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Informations Passager</Text>
            
            <Text style={styles.label}>Nom</Text>
            <TextInput style={styles.input} placeholder="Votre nom" onChangeText={(val) => setForm({...form, nom: val})} />

            <Text style={styles.label}>Prénom</Text>
            <TextInput style={styles.input} placeholder="Votre prénom" onChangeText={(val) => setForm({...form, prenom: val})} />

            <Text style={styles.label}>Téléphone</Text>
            <TextInput style={styles.input} keyboardType="phone-pad" placeholder="+237 ........." onChangeText={(val) => setForm({...form, telephone: val})} />
            <Text style={styles.sectionTitle}>Options de Voyage</Text>
            <View style={styles.radioGroup}>
              {['Économique', 'Business', 'Première Classe'].map((cl) => (
                <TouchableOpacity 
                  key={cl} 
                  style={[styles.radioButton, form.classe === cl && styles.radioSelected]} 
                  onPress={() => setForm({...form, classe: cl})}
                >
                  <Text style={[styles.radioText, form.classe === cl && styles.radioTextSelected]}>{cl}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Nombre de voyageurs</Text>
            <TextInput 
              style={[styles.input, {width: 80}]} 
              keyboardType="numeric" 
              value={form.nombre_places} 
              onChangeText={(val) => setForm({...form, nombre_places: val})} 
            />


            <Text style={styles.sectionTitle}>Paiement Sécurisé</Text>
            <View style={styles.paymentGrid}>
            {[
                { id: 'Orange Money', label: 'Orange', img: require('../../assets/orange.png') },
                { id: 'Mobile Money', label: 'MTN', img: require('../../assets/mobile.png') },
                { id: 'Carte Bancaire', label: 'Carte', img: require('../../assets/carte.jpeg') }
            ].map((p) => (
                <TouchableOpacity 
                key={p.id} 
                style={[styles.paymentCard, form.paiement === p.id && styles.paymentSelected]} 
                onPress={() => setForm({...form, paiement: p.id})}
                >
                    <Image source={p.img} style={styles.paymentImage} resizeMode="contain" />
                    <Text style={styles.paymentLabel}>{p.label}</Text>
                    {form.paiement === p.id && (
                        <View style={styles.checkBadge}>
                        <Text style={{color: '#fff', fontSize: 10}}>✓</Text>
                        </View>
                    )}
                </TouchableOpacity>
            ))}
            </View>

            <TouchableOpacity style={styles.btnSubmit} onPress={handleBooking}>
              <Text style={styles.btnSubmitText}>Confirmer ma réservation</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f2f5' 
},
  scrollContent: { 
    padding: 15 
},
  headerCard: { 
    backgroundColor: '#1a2a6c', 
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 15 
},
  headerTitle: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold' 
},
  routeInfo: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 10 
},
  cityText: { 
    color: '#fff', 
    fontSize: 22, 
    fontWeight: 'bold' 
},
  planeIcon: { 
    color: '#fff', 
    marginHorizontal: 15, 
    fontSize: 20 
},
  headerSub: { 
    color: 'rgba(255,255,255,0.7)', 
    marginTop: 10, 
    fontSize: 12 
},
  
  formCard: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 15, 
    elevation: 3 
},
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#1a2a6c', 
    marginTop: 20, 
    marginBottom: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee', 
    paddingBottom: 5 
},
  label: { 
    fontSize: 12, 
    color: '#666', 
    fontWeight: 'bold', 
    marginBottom: 5 
},
  input: { 
    backgroundColor: '#f8f9fa', 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 15 
},
  
  radioGroup: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 15 
},
  radioButton: { 
    flex: 1, 
    padding: 10, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 8, 
    alignItems: 'center', 
    marginHorizontal: 2 
},

  radioSelected: { 
    backgroundColor: '#1a2a6c', 
    borderColor: '#1a2a6c' 
},
  radioText: { 
    fontSize: 11, 
    color: '#666' 
},
  radioTextSelected: { 
    color: '#fff', 
    fontWeight: 'bold' 
},

  paymentGrid: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 30, 
    marginTop: 10  
},
 
 paymentCard: { 
    flex: 1, 
    padding: 10, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 12, 
    alignItems: 'center', 
    marginHorizontal: 5, 
    backgroundColor: '#fff', 
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    position: 'relative'
  },
  paymentSelected: { 
    borderColor: '#1a2a6c', 
    backgroundColor: '#eef2ff', 
    borderWidth: 2 
},
  paymentLabel: { 
    fontSize: 12, 
    fontWeight: 'bold', 
    color: '#333' 
},

  btnSubmit: { 
    backgroundColor: '#1a2a6c', 
    padding: 18, 
    borderRadius: 10, 
    alignItems: 'center' 
},
  btnSubmitText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16 },
  
  paymentImage: { 
    width: 40, 
    height: 40, 
    marginBottom: 8 
  },
  paymentLabel: { 
    fontSize: 10, 
    fontWeight: 'bold', 
    color: '#333',
    textAlign: 'center'
  },
  checkBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#1a2a6c',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fff'
  }
});