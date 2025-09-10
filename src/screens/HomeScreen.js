import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>Bem-vindo Professor!</Title>
          <Paragraph>Gerencie seus alunos de idiomas de forma eficiente</Paragraph>
        </Card.Content>
      </Card>

      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          style={styles.button}
          onPress={() => navigation.navigate('StudentList')}
          icon="account-group"
        >
          Ver Alunos
        </Button>

        <Button
          mode="outlined"
          style={styles.button}
          onPress={() => navigation.navigate('StudentForm')}
          icon="account-plus"
        >
          Novo Aluno
        </Button>

        <Button
          mode="outlined"
          style={styles.button}
          onPress={() => navigation.navigate('Statistics')}
          icon="chart-line"
        >
          Estatísticas
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  card: {
    marginBottom: 20,
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    paddingVertical: 8,
  },
});