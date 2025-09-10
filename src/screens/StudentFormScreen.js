import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { TextInput, Button, Title, HelperText } from 'react-native-paper';
import { saveStudent } from '../data/Storage';

export default function StudentFormScreen({ navigation, route }) {
  const student = route.params?.student || {};
  const isEdit = !!student.id;

  const [name, setName] = useState(student.name || '');
  const [age, setAge] = useState(student.age ? String(student.age) : '');
  const [city, setCity] = useState(student.city || '');
  const [classDay, setClassDay] = useState(student.classDay || '');
  const [classTime, setClassTime] = useState(student.classTime || '');
  const [paymentDay, setPaymentDay] = useState(student.paymentDay || '');
  const [observations, setObservations] = useState(student.observations || '');

  const [errors, setErrors] = useState({});

  useEffect(() => {
    navigation.setOptions({
      title: isEdit ? 'Editar Aluno' : 'Novo Aluno',
    });
  }, [isEdit, navigation]);

  const validate = () => {
    const newErrors = {};
    
    if (!name.trim()) newErrors.name = 'Nome é obrigatório';
    if (!age.trim()) newErrors.age = 'Idade é obrigatória';
    if (!city.trim()) newErrors.city = 'Cidade é obrigatória';
    if (!classDay.trim()) newErrors.classDay = 'Dia da aula é obrigatório';
    if (!classTime.trim()) newErrors.classTime = 'Horário é obrigatório';
    if (!paymentDay.trim()) newErrors.paymentDay = 'Dia de pagamento é obrigatório';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;

    const studentData = {
      ...student,
      name: name.trim(),
      age: parseInt(age),
      city: city.trim(),
      classDay: classDay.trim(),
      classTime: classTime.trim(),
      paymentDay: paymentDay.trim(),
      observations: observations.trim(),
    };

    try {
      await saveStudent(studentData);
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao salvar aluno:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <TextInput
          label="Nome *"
          value={name}
          onChangeText={setName}
          error={!!errors.name}
          style={styles.input}
        />
        {errors.name && <HelperText type="error">{errors.name}</HelperText>}

        <TextInput
          label="Idade *"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          error={!!errors.age}
          style={styles.input}
        />
        {errors.age && <HelperText type="error">{errors.age}</HelperText>}

        <TextInput
          label="Cidade *"
          value={city}
          onChangeText={setCity}
          error={!!errors.city}
          style={styles.input}
        />
        {errors.city && <HelperText type="error">{errors.city}</HelperText>}

        <TextInput
          label="Dia da Aula * (ex: Segunda-feira)"
          value={classDay}
          onChangeText={setClassDay}
          error={!!errors.classDay}
          style={styles.input}
        />
        {errors.classDay && <HelperText type="error">{errors.classDay}</HelperText>}

        <TextInput
          label="Horário da Aula * (ex: 14:00)"
          value={classTime}
          onChangeText={setClassTime}
          error={!!errors.classTime}
          style={styles.input}
        />
        {errors.classTime && <HelperText type="error">{errors.classTime}</HelperText>}

        <TextInput
          label="Dia de Pagamento * (ex: 05)"
          value={paymentDay}
          onChangeText={setPaymentDay}
          keyboardType="numeric"
          error={!!errors.paymentDay}
          style={styles.input}
        />
        {errors.paymentDay && <HelperText type="error">{errors.paymentDay}</HelperText>}

        <TextInput
          label="Observações"
          value={observations}
          onChangeText={setObservations}
          multiline
          numberOfLines={3}
          style={styles.input}
        />

        <Button
          mode="contained"
          onPress={handleSave}
          style={styles.saveButton}
          icon={isEdit ? 'check' : 'plus'}
        >
          {isEdit ? 'Atualizar' : 'Cadastrar'}
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 16,
  },
  input: {
    marginBottom: 8,
    backgroundColor: 'white',
  },
  saveButton: {
    marginTop: 16,
    paddingVertical: 8,
  },
});