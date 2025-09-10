import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Account = () => {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <Image
            style={styles.avatar}
            source={{
              uri: 'https://www.w3schools.com/w3images/avatar2.png', // Placeholder image URL
            }}
          />
        </View>
        <Text style={styles.title}>John Doe</Text>
        <Text style={styles.subtitle}>Username: johndoe</Text>
        <Text style={styles.subtitle}>Email: johndoe@example.com</Text>
      </View>

      {/* Use TouchableOpacity for better touch feedback */}
      <TouchableOpacity style={styles.buttonContainer} onPress={() => { /* Handle Logout */ }}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    height : "101%"
  },
  profileCard: {
    width: '100%',
    padding: 25,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#ff6347', // Tomato color for the border
    borderRadius: 50,
    padding: 3,
    backgroundColor: '#fff', // White background for avatar container
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // Circular avatar
    borderWidth: 2,
    borderColor: '#fff', // White border around the avatar
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#777',
    marginBottom: 5,
  },
  buttonContainer: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 25,
    backgroundColor: '#ff6347', // Tomato background color for the button
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    opacity: 0.9, // Slight opacity for a modern look
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});

export default Account;
