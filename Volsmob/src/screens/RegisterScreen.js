import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, Alert, SafeAreaView, KeyboardAvoidingView, ScrollView } from 'react-native';
import { apiService } from '../service/api';

export default function RegisterScreen({ navigation }) {
  const [nom, setNom] = useState(''); 
  const [prenom, setPrenom] = useState(''); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!nom ||!prenom || !email || !password) {
        Alert.alert("Erreur", "Tous les champs sont obligatoires");
        return;
    }
    try {
       const data = await apiService.register({ nom, prenom, email, password });
      
      if (data.status === 'success') {
        Alert.alert("Bravo", "Compte créé ! Connectez-vous.");
        navigation.navigate('Login');
      } else {
        Alert.alert("Erreur", data.message || "Inscription échouée");
      }
    } catch (e) {
      Alert.alert("Erreur", "Serveur injoignable");
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <KeyboardAvoidingView  style={{flex: 1}}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.logo}>Créer un compte</Text>
          <Text style={styles.label}>nom </Text>
          <TextInput style={styles.input} 
            placeholder="jean"  
            value={nom}  
            onChangeText={setNom} 
          />
          <Text style={styles.label}>Prénom </Text>
          <TextInput 
            style={styles.input} 
            placeholder="pierre"  
            value={prenom}  
            onChangeText={setPrenom} 
          />
          
           <Text style={styles.label}>Email</Text>
           <TextInput 
                style={styles.input} 
                placeholder="jean@email.com" 
                value={email} 
                onChangeText={setEmail} 
                autoCapitalize="none"
                keyboardType="email-address"
           />
                
            <Text style={styles.label}>Mot de passe</Text>
            <TextInput 
                style={styles.input} 
                placeholder="••••••••" 
                value={password} 
                onChangeText={setPassword} 
                secureTextEntry={true} 
            />

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>S'inscrire</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.link}>Déjà un compte ? Connectez-vous</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 20, 
    justifyContent: 'center', 
    flexGrow: 1 
},

  logo: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 30, 
    color: '#007bff' 
},

  label: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#333', 
    marginBottom: 5, 
    marginLeft: 5 
},
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 20, 
    fontSize: 16,
    backgroundColor: '#f9f9f9'
  },
  button: { 
    backgroundColor: '#007bff', 
    padding: 15, 
    borderRadius: 10, 
    elevation: 2 
},
  buttonText: { 
    color: '#fff', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    fontSize: 16 
},
  link: { 
    textAlign: 'center', 
    marginTop: 25, 
    color: '#007bff', 
    fontWeight: '500' 
}
});

