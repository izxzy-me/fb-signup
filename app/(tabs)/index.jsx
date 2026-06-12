import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.logo}>facebook</Text>
      <Text style={styles.heading}>Create a new account</Text>
      <Text style={styles.subtext}>It's quick and easy.</Text>

      <View style={styles.row}>
        <TextInput style={styles.Input} placeholder="First name" />
        <TextInput style={styles.Input} placeholder="Last name" />
      </View>

      <TextInput style={styles.input} placeholder="Mobile number or email address" />
      <TextInput style={styles.input} placeholder="New password" secureTextEntry />
      <Text style={styles.label}>Birthday</Text>
      <View style={styles.row}>
  <TextInput style={styles.Input} placeholder="Day" />
  <TextInput style={styles.Input} placeholder="Month" />
  <TextInput style={styles.Input} placeholder="Year" />
</View>
       <Text style={styles.label}>Gender</Text>
       <View style={styles.row}>
  <TouchableOpacity style={styles.genderBox}>
    <Text>Male</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.genderBox}>
    <Text>Female</Text>
  </TouchableOpacity>
  <TouchableOpacity style={styles.genderBox}>
    <Text>Custom</Text>
  </TouchableOpacity>
</View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.agreement}>By clicking Sign Up, you agree to our Terms, Privacy Policy and Cookies Policy.</Text>

    </ScrollView>
  );
}






const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
    justifyContent: 'center',
  },


  logo: {
    fontSize: 40,
    color: '#1877F2',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },


  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },

  subtext: {
    fontSize: 14,
    color: '#606770',
    textAlign: 'center', marginBottom: 20,
  },


 row: {
  flexDirection: 'row',
  gap: 10,
  marginBottom: 10,
},

  Input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    fontSize: 14,
    width: '31%',
  },




  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    fontSize: 14,
    marginBottom: 10,
  },


  button: {
    backgroundColor: '#00A400',
    padding: 15,
    borderRadius: 25,
    marginTop: 10,
  },


  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold', fontSize: 16,
  },

  genderBox: {
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 5,
  padding: 12,
  width: '31%',
  alignItems: 'center',
},


agreement: {
  fontSize: 12,
  color: '#606770',
  textAlign: 'center',
  marginTop: 15,
},

label: {
  fontSize: 14,
  color: '#606770',
  marginTop: 10,
  marginBottom: 5,
},
});