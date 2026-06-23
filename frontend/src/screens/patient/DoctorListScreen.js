import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import doctorService from '../../services/doctorService';
import DoctorCard from '../../components/DoctorCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function DoctorListScreen({ navigation }) {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useFocusEffect(
    useCallback(() => {
      fetchDoctors();
    }, [])
  );

  useEffect(() => {
    filterDoctorList();
  }, [search, doctors]);

  const fetchDoctors = async () => {
    try {
      setError('');
      const data = await doctorService.getActiveDoctors();
      setDoctors(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to load doctors list.');
    } finally {
      setLoading(false);
    }
  };

  const filterDoctorList = () => {
    if (!search.trim()) {
      setFilteredDoctors(doctors);
      return;
    }

    const query = search.toLowerCase();
    const filtered = doctors.filter(
      (doc) =>
        doc.fullName.toLowerCase().includes(query) ||
        doc.specialization.toLowerCase().includes(query)
    );
    setFilteredDoctors(filtered);
  };

  if (loading && doctors.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBarContainer}>
        <TextInput
          style={styles.searchBar}
          placeholder="🔍 Search doctor by name or specialization..."
          placeholderTextColor={COLORS.placeholder}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ErrorMessage message={error} />

      <FlatList
        data={filteredDoctors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DoctorCard
            doctor={item}
            onBookPress={() => navigation.navigate('BookAppointment', { doctor: item })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>No active doctors match your search.</Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
        onRefresh={fetchDoctors}
        refreshing={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  searchBarContainer: {
    padding: SPACING.md,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...SHADOWS.sm
  },
  searchBar: {
    height: 40,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text
  },
  listContainer: {
    paddingVertical: SPACING.sm,
    flexGrow: 1
  },
  emptyContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
    marginTop: SPACING.xl
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm
  },
  emptyText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary
  }
});
