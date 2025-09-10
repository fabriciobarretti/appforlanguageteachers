import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Card, Title, Paragraph, SegmentedButtons } from 'react-native-paper';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { getStudents } from '../data/Storage';
import moment from 'moment';

const screenWidth = Dimensions.get('window').width;

export default function StatisticsScreen() {
  const [students, setStudents] = useState([]);
  const [timeRange, setTimeRange] = useState('6');
  const [chartType, setChartType] = useState('students');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const studentsData = await getStudents();
    setStudents(studentsData);
  };

  const generateTimeData = () => {
    const months = parseInt(timeRange);
    const data = [];
    const labels = [];

    for (let i = months - 1; i >= 0; i--) {
      const date = moment().subtract(i, 'months');
      labels.push(date.format('MMM/YY'));
      
      const monthStudents = students.filter(student => 
        moment(student.createdAt).isSame(date, 'month')
      );
      data.push(monthStudents.length);
    }

    return { labels, data };
  };

  const generateRevenueData = () => {
    const months = parseInt(timeRange);
    const data = [];
    const labels = [];

    for (let i = months - 1; i >= 0; i--) {
      const date = moment().subtract(i, 'months');
      labels.push(date.format('MMM/YY'));
      
      const monthRevenue = students.reduce((total, student) => {
        const monthlyPayments = student.payments?.filter(payment => {
          const paymentMonth = payment.month || moment(payment.date).format('MM/YYYY');
          return paymentMonth === date.format('MM/YYYY');
        }) || [];
        
        return total + monthlyPayments.reduce((sum, payment) => sum + payment.amount, 0);
      }, 0);

      data.push(monthRevenue);
    }

    return { labels, data };
  };

  const generateCityData = () => {
    const cityCount = {};
    students.forEach(student => {
      cityCount[student.city] = (cityCount[student.city] || 0) + 1;
    });

    return {
      labels: Object.keys(cityCount),
      data: Object.values(cityCount),
    };
  };

  const renderChart = () => {
    if (chartType === 'students') {
      const { labels, data } = generateTimeData();
      return (
        <LineChart
          data={{
            labels,
            datasets: [{ data }],
          }}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      );
    } else if (chartType === 'revenue') {
      const { labels, data } = generateRevenueData();
      return (
        <BarChart
          data={{
            labels,
            datasets: [{ data }],
          }}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          style={styles.chart}
        />
      );
    } else {
      const { labels, data } = generateCityData();
      return (
        <PieChart
          data={data.map((value, index) => ({
            name: labels[index],
            population: value,
            color: `#${Math.floor(Math.random()*16777215).toString(16)}`,
            legendFontColor: '#7F7F7F',
            legendFontSize: 12,
          }))}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          style={styles.chart}
        />
      );
    }
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#007aff',
    },
  };

  const totalRevenue = students.reduce((total, student) => {
    return total + (student.payments?.reduce((sum, payment) => sum + payment.amount, 0) || 0);
  }, 0);

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.summaryCard}>
        <Card.Content>
          <Title>Resumo Geral</Title>
          <Paragraph>Total de Alunos: {students.length}</Paragraph>
          <Paragraph>Faturamento Total: R$ {totalRevenue.toFixed(2)}</Paragraph>
          <Paragraph>Média por Aluno: R$ {(totalRevenue / (students.length || 1)).toFixed(2)}</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.chartCard}>
        <Card.Content>
          <Title>Gráficos</Title>
          
          <SegmentedButtons
            value={timeRange}
            onValueChange={setTimeRange}
            buttons={[
              { value: '3', label: '3 meses' },
              { value: '6', label: '6 meses' },
              { value: '12', label: '1 ano' },
            ]}
            style={styles.segment}
          />

          <SegmentedButtons
            value={chartType}
            onValueChange={setChartType}
            buttons={[
              { value: 'students', label: 'Alunos' },
              { value: 'revenue', label: 'Faturamento' },
              { value: 'cities', label: 'Cidades' },
            ]}
            style={styles.segment}
          />

          {renderChart()}
        </Card.Content>
      </Card>
    </ScrollView>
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
  chartCard: {
    marginBottom: 16,
  },
  segment: {
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
});