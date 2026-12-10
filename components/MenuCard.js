
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function MenuCard({
  name,
  price,
  details,
  onPress,
}) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <View style={styles.iconBox}>
            <Text style={styles.icon}>🌿</Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>
              {name}
            </Text>

            <Text style={styles.details}>
              {details || 'No details yet'}
            </Text>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            Rs. {price}
          </Text>

          <Text style={styles.addText}>
            + Add to order
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 8,
    marginVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E4D4',
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 40,
    height: 40,
    backgroundColor: '#E6F0D9',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },
  icon: {
    fontSize: 18,
  },
  info: {
    flex: 1,
  },
  name: {
    color: '#174C35',
    fontSize: 16,
    fontWeight: 'bold',
  },
  details: {
    color: '#858585',
    fontSize: 12,
    marginTop: 5,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: '#EDF0E7',
  },
  price: {
    color: '#D96C42',
    fontSize: 12,
    fontWeight: 'bold',
  },
  addText: {
    color: '#38764E',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
