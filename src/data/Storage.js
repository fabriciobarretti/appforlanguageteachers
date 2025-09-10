import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

const STUDENTS_KEY = '@language_teacher:students';

export const saveStudent = async (student) => {
  try {
    const students = await getStudents();
    if (student.id) {
      // Editar aluno existente
      const index = students.findIndex(s => s.id === student.id);
      if (index !== -1) {
        students[index] = student;
      }
    } else {
      // Novo aluno
      student.id = uuidv4();
      student.createdAt = new Date().toISOString();
      student.payments = [];
      students.push(student);
    }
    
    await AsyncStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    return student;
  } catch (error) {
    console.error('Erro ao salvar aluno:', error);
    throw error;
  }
};

export const getStudents = async () => {
  try {
    const studentsJson = await AsyncStorage.getItem(STUDENTS_KEY);
    return studentsJson ? JSON.parse(studentsJson) : [];
  } catch (error) {
    console.error('Erro ao carregar alunos:', error);
    return [];
  }
};

export const deleteStudent = async (id) => {
  try {
    const students = await getStudents();
    const filteredStudents = students.filter(student => student.id !== id);
    await AsyncStorage.setItem(STUDENTS_KEY, JSON.stringify(filteredStudents));
    return true;
  } catch (error) {
    console.error('Erro ao deletar aluno:', error);
    throw error;
  }
};

export const addPayment = async (studentId, paymentData) => {
  try {
    const students = await getStudents();
    const student = students.find(s => s.id === studentId);
    
    if (student) {
      paymentData.id = uuidv4();
      paymentData.date = new Date().toISOString();
      student.payments.push(paymentData);
      
      await AsyncStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
      return paymentData;
    }
    
    return null;
  } catch (error) {
    console.error('Erro ao adicionar pagamento:', error);
    throw error;
  }
};