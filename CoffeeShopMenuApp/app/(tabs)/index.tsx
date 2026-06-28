import {View, Text, FlatList, StyleSheet, Button, TouchableOpacity} from 'react-native';

const menuItems = [
  {id: '1', category: 'Waffles', name: 'Chocolate'},
  {id: '2', category: 'Waffles', name: 'Maple'},
  {id: '3', category: 'Waffles', name: "Cookies 'n' Cream"},
  {id: '4', category: 'Hot Drinks', name: 'Americano'},
  {id: '5', category: 'Hot Drinks', name: 'Cappuccino'},
  {id: '6', category: 'Hot Drinks', name: 'Latte'},
  {id: '7', category: 'Cold Drinks', name: 'Iced Coffee'},
  {id: '8', category: 'Cold Drinks', name: 'Frappuccino'}
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Kapine - Menu</Text>
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <TouchableOpacity style={styles.buttonContainer}>
              <Text style={styles.borderText}>View Item</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 20, marginTop: 50, backgroundColor: '#30302E'},
  heading: {fontSize: 24, marginBottom: 20, color: '#FAF9F5', fontWeight: 'bold'},
  item: {marginBottom: 12, borderBottomColor: '#FAF9F5', borderBottomWidth: 2},
  category: {fontSize: 12, color: '#888', fontWeight: 'bold'},
  name: {fontSize: 18, color: '#FAF9F5', fontWeight: 'bold'},
  buttonContainer: {width: 100, borderColor: '#FAF9F5', borderWidth: 2, backgroundColor: '#30302E', borderRadius: 10, margin: 10},
  borderText: {color: '#FAF9F5', fontWeight: 'bold', textAlign: 'center', padding: 10}
});
