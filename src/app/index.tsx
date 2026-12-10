
import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import MenuCard from '../components/MenuCard';

export default function HomeScreen() {
  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);

  const menuItems = [
    {
      id: '1',
      name: 'Veggie Burger',
      price: 320,
      details: 'Fresh vegetable patty with cheese',
    },
    {
      id: '2',
      name: 'Paneer Pizza',
      price: 450,
      details: 'Paneer, capsicum and olives',
    },
    {
      id: '3',
      name: 'Vegetable Biryani',
      price: 280,
    },
    {
      id: '4',
      name: 'Garden Sandwich',
      price: 200,
      details: 'Fresh cucumber, tomato and lettuce',
    },
    {
      id: '5',
      name: 'Fresh Orange Juice',
      price: 150,
    },
  ];

  const handleAddToOrder = (price: number) => {
    setOrderCount((previous) => previous + 1);
    setTotal((previous) => previous + price);
  };

  const handleClear = () => {
    setOrderCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.tagline}>
          FRESH • HEALTHY • VEGETARIAN
        </Text>

        <Text style={styles.heading}>
          Green Garden
        </Text>

        <Text style={styles.subtitle}>
          Delicious food, naturally fresh.
        </Text>
      </View>

      <View style={styles.menuHeader}>
        <Text style={styles.sectionTitle}>
          Our Menu
        </Text>

        <Text style={styles.itemCount}>
          {menuItems.length} items on the menu
        </Text>
      </View>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items found
          </Text>
        }
      />

      <View style={styles.orderBox}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderTitle}>
            Your Order
          </Text>

          <Text style={styles.orderCount}>
            Items: {orderCount}
          </Text>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            Total Amount
          </Text>

          <Text style={styles.totalPrice}>
            Total: Rs. {total}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleClear}
          style={styles.clearButton}
        >
          <Text style={styles.clearButtonText}>
            Clear Order
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3E9',
    padding: 5,
  },
  header: {
    backgroundColor: '#174C35',
    padding: 7,
    borderRadius: 12,
    marginBottom: 14,
  },
  tagline: {
    color: '#D5E7B5',
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 12,
  },
  subtitle: {
    color: '#E4EBD9',
    fontSize: 8,
    marginTop: 5,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#174C35',
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemCount: {
    color: '#8A6845',
    fontSize: 10,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#777777',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 10,
  },
  orderBox: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D8DDC9',
    marginTop: 10,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderTitle: {
    color: '#174C35',
    fontSize: 12,
    fontWeight: 'bold',
  },
  orderCount: {
    color: '#8A6845',
    fontSize: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 12,
  },
  totalLabel: {
    color: '#555555',
    fontSize: 9,
  },
  totalPrice: {
    color: '#174C35',
    fontSize: 15,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#D96C42',
    padding: 8,
    borderRadius: 12,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
