import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import HomeScreen from './src/screens/HomeScreen';
import StudentListScreen from './src/screens/StudentListScreen';
import StudentFormScreen from './src/screens/StudentFormScreen';
import StatisticsScreen from './src/screens/StatisticsScreen';
import PaymentScreen from './src/screens/PaymentScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Professor de Idiomas' }} />
          <Stack.Screen name="StudentList" component={StudentListScreen} options={{ title: 'Lista de Alunos' }} />
          <Stack.Screen name="StudentForm" component={StudentFormScreen} options={{ title: 'Cadastrar Aluno' }} />
          <Stack.Screen name="Statistics" component={StatisticsScreen} options={{ title: 'Estatísticas' }} />
          <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: 'Controle de Pagamentos' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}