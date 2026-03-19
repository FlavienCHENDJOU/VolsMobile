import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BASE_URL } from '../service/api';

export default function ProfileScreen( navigation ) {
  
  const handleLogout = () => {
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={100} color="#1a2a6c" />
        </View>
        <Text style={styles.userName}>Flavien Chendjou</Text>
        <Text style={styles.userEmail}>flavien@email.com</Text>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="settings-outline" size={24} color="#333" />
          <Text style={styles.menuText}>Paramètres du compte</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="notifications-outline" size={24} color="#333" />
          <Text style={styles.menuText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="shield-checkmark-outline" size={24} color="#333" />
          <Text style={styles.menuText}>Sécurité & Confidentialité</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.menuItem, styles.logoutItem]} 
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={24} color="#d9534f" />
          <Text style={[styles.menuText, {color: '#d9534f'}]}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
},
  header: { 
    backgroundColor: '#fff', 
    alignItems: 'center', 
    paddingVertical: 40, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  avatarContainer: { 
    marginBottom: 10 
},
  userName: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#1a2a6c' 
},

  userEmail: { 
    fontSize: 14, 
    color: '#666', 
    marginTop: 5 
},
 
menuContainer: { 
    marginTop: 20, 
    paddingHorizontal: 20 
},
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 10,
    elevation: 2
  },
  menuText: { 
    marginLeft: 15, 
    fontSize: 16, 
    color: '#333', 
    fontWeight: '500' 
},
  logoutItem: { 
    marginTop: 20, 
    borderColor: '#d9534f', 
    borderWidth: 1 }
});