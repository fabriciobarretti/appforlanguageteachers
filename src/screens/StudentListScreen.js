import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, IconButton, Searchbar } from 'react-native-paper';
import { getStudents, deleteStudent } from '../data/Storage';
import moment from 'moment';

export default function StudentListScreen({ navigation }) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    const filtered = students.filter(student =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.city.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredStudents(filtered);
  }, [searchQuery, students]);

  const loadStudents = async () => {
    const studentsData = await getStudents();
    setStudents(studentsData);
  };

  const handleDelete = (student) => {
    Alert.alert(
      'Confirmar Exclusão',
      `Deseja excluir o aluno ${student.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await deleteStudent(student.id);
            loadStudents();
          },
        },
      ]
    );
  };

  const renderStudent = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content>
        <Title>{item.name}</Title>
        <Paragraph>Idade: {item.age} anos</Paragraph>
        <Paragraph>Cidade: {item.city}</Paragraph>
        <Paragraph>Aulas: {item.classDay} às {item.classTime}</Paragraph>
        <Paragraph>Pagamento: dia {item.paymentDay}</Paragraph>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => navigation.navigate('StudentForm', { student: item })}>
          Editar
        </Button>
        <Button onPress={() => navigation.navigate('Payment', { student: item })}>
          Pagamentos
        </Button>
        <IconButton
          icon="delete"
          color="#ff4444"
          onPress={() => handleDelete(item)}
        />
      </Card.Actions>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Buscar alunos..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.search}
      />
      
      <FlatList
        data={filteredStudents}
        renderItem={renderStudent}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
      
      <Button
        mode="contained"
        style={styles.fab}
        onPress={() => navigation.navigate('StudentForm')}
        icon="plus"
      >
        Novo Aluno
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  search: {
    margin: 16,
    marginBottom: 8,
  },
  list: {
    padding: 16,
    paddingTop: 8,
  },
  card: {
    marginBottom: 12,
  },
  fab: {
    margin: 16,
    marginTop: 8,
  },
});