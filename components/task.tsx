import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


type TaskProps = {
  text: string;
  onDelete: () => void;
};

export default function Task({ text, onDelete }: TaskProps) {
  return (
    <TouchableOpacity onPress={onDelete} activeOpacity={0.7}>
      <View style={styles.item}>
        <Text style={styles.itemText}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    
    elevation: 3,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
});