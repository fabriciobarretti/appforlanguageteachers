import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Button, TextInput, Dialog, Portal } from 'react-native-paper';
import { getStudents, addPayment } from '../data/Storage';
import moment from 'moment';

export default function PaymentScreen({ navigation, route }) {
  const { student } = route.params;
  const [payments, setPayments] = useState(student.payments || []);
  const [amount, setAmount] = useState('');
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      title: `Pagamentos - ${student.name}`,
    });
  }, [student.name]);

  const handleAddPayment = async () => {
    if (!amount.trim()) return;

    const paymentData = {
      amount: parseFloat(amount),
      month: moment().format('MM/YYYY'),
    };

    try {
      const newPayment = await addPayment(student.id, paymentData);
      setPayments([...payments, newPayment]);
      setAmount('');
      setShowDialog(false);
    } catch (error) {
      console.error('Erro ao adicionar pagamento:', error);
    }
  };

  const renderPayment = ({ item }) => (
    <Card style={styles.paymentCard}>
      <Card.Content>
        <Title>R$ {item.amount.toFixed(2)}</Title>
        <Paragraph>Mês: {item.month}</Paragraph>
        <Paragraph>Data: {moment(item.date).format('DD/MM/YYYY HH:mm')}</Paragraph>
      </Card.Content>
    </Card>
  );

  const totalPaid = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <View style={styles.container}>
      <Card style={styles.summaryCard}>
        <Card.Content>
          <Title>Resumo Financeiro</Title>
          <Paragraph>Total de pagamentos: {payments.length}</Paragraph>
          <Paragraph>Valor total recebido: R$ {totalPaid.toFixed(2)}</Paragraph>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={() => setShowDialog(true)}
        style={styles.addButton}
        icon="cash"
      >
        Registrar Pagamento
      </Button>

      <FlatList
        data={payments.sort((a, b) => new Date(b.date) - new Date(a.date))}
        renderItem={renderPayment}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />

      <Portal>
        <Dialog visible={showDialog} onDismiss={() => setShowDialog(false)}>
          <Dialog.Title>Registrar Pagamento</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Valor (R$)"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              style={styles.input}
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowDialog(false)}>Cancelar</Button>
            <Button onPress={handleAddPayment}>Confirmar</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  summaryCard: {
    marginBottom: 16,
  },
  addButton: {
    marginBottom: 16,
  },
  list: {
    paddingBottom: 16,
  },
  paymentCard: {
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
  },
});