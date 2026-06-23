import React, { useState, useEffect, useContext, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, TouchableOpacity, TextInput, Modal } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import doctorService from '../../services/doctorService';
import appointmentService from '../../services/appointmentService';
import AppointmentCard from '../../components/AppointmentCard';
import CustomButton from '../../components/CustomButton';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { COLORS, SPACING, FONT_SIZES, SHADOWS } from '../../theme/theme';

export default function DoctorHomeScreen() {
  const { user, profileId } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('PENDING'); // PENDING, ACCEPTED, HISTORY
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Prescription modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedApptId, setSelectedApptId] = useState(null);
  const [prescriptionText, setPrescriptionText] = useState('');
  const [modalSubmitting, setModalSubmitting] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (profileId) {
        fetchAppointments();
      }
    }, [profileId])
  );

  useEffect(() => {
    filterAppointmentsList();
  }, [appointments, activeTab]);

  const fetchAppointments = async () => {
    try {
      setError('');
      const data = await doctorService.getAssignedAppointments(profileId);
      setAppointments(data);
    } catch (err) {
      setError(err.formattedMessage || 'Failed to load assigned appointments.');
    } finally {
      setLoading(false);
    }
  };

  const filterAppointmentsList = () => {
    const list = appointments.filter((appt) => {
      if (activeTab === 'PENDING') return appt.status === 'PENDING';
      if (activeTab === 'ACCEPTED') return appt.status === 'ACCEPTED';
      // History captures COMPLETED, CANCELLED, and REJECTED
      return appt.status === 'COMPLETED' || appt.status === 'CANCELLED' || appt.status === 'REJECTED';
    });

    // Sort by date: pending/accepted ascending, history descending
    list.sort((a, b) => {
      const diff = new Date(a.appointmentDate) - new Date(b.appointmentDate);
      return activeTab === 'HISTORY' ? -diff : diff;
    });

    setFilteredAppointments(list);
  };

  const handleAccept = async (id) => {
    try {
      setLoading(true);
      await doctorService.acceptAppointment(id);
      Alert.alert('Success', 'Appointment accepted!');
      fetchAppointments();
    } catch (err) {
      Alert.alert('Error', err.formattedMessage || 'Failed to accept appointment');
      setLoading(false);
    }
  };

  const handleReject = (id) => {
    Alert.alert(
      'Reject Appointment',
      'Are you sure you want to reject this appointment?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reject',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await doctorService.rejectAppointment(id);
              Alert.alert('Success', 'Appointment rejected.');
              fetchAppointments();
            } catch (err) {
              Alert.alert('Error', err.formattedMessage || 'Failed to reject appointment');
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  const openPrescriptionModal = (id) => {
    setSelectedApptId(id);
    setPrescriptionText('');
    setModalVisible(true);
  };

  const submitPrescription = async () => {
    if (!prescriptionText.trim()) {
      Alert.alert('Error', 'Prescription details are required.');
      return;
    }

    setModalSubmitting(true);
    try {
      await appointmentService.addPrescription(selectedApptId, prescriptionText);
      Alert.alert('Success', 'Prescription added and appointment completed successfully!');
      setModalVisible(false);
      fetchAppointments();
    } catch (err) {
      Alert.alert('Error', err.formattedMessage || 'Failed to submit prescription.');
    } finally {
      setModalSubmitting(false);
    }
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.welcomeText}>Welcome, Doctor</Text>
      <Text style={styles.docName}>Dr. {user?.fullName}</Text>
      
      {/* Selector Tabs */}
      <View style={styles.tabContainer}>
        {['PENDING', 'ACCEPTED', 'HISTORY'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab ? styles.tabButtonActive : null]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab ? styles.tabTextActive : null]}>
              {tab === 'PENDING' ? 'New' : tab === 'ACCEPTED' ? 'Accepted' : 'History'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ErrorMessage message={error} />
    </View>
  );

  if (loading && appointments.length === 0) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredAppointments}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => (
          <AppointmentCard appointment={item} role="DOCTOR">
            {item.status === 'PENDING' && (
              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={[styles.actionBtn, styles.rejectBtn]}
                  onPress={() => handleReject(item.id)}
                >
                  <Text style={[styles.actionBtnText, styles.rejectText]}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionBtn, styles.acceptBtn]}
                  onPress={() => handleAccept(item.id)}
                >
                  <Text style={[styles.actionBtnText, styles.acceptText]}>Accept</Text>
                </TouchableOpacity>
              </View>
            )}

            {item.status === 'ACCEPTED' && (
              <CustomButton
                title="Add Prescription"
                onPress={() => openPrescriptionModal(item.id)}
                type="success"
                style={styles.presBtn}
              />
            )}
          </AppointmentCard>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyText}>No appointments in this category.</Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
        onRefresh={fetchAppointments}
        refreshing={loading}
      />

      {/* Prescription Modal Popup */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Consultation Diagnosis</Text>
            <Text style={styles.modalSub}>Write prescription details below. This will mark the appointment as COMPLETED.</Text>
            
            <TextInput
              style={styles.modalInput}
              placeholder="e.g. Paracetamol 500mg, 1 tablet 3 times a day for 5 days. Drink plenty of water."
              placeholderTextColor={COLORS.placeholder}
              value={prescriptionText}
              onChangeText={setPrescriptionText}
              multiline
              numberOfLines={6}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.modalCancel]}
                onPress={() => setModalVisible(false)}
                disabled={modalSubmitting}
              >
                <Text style={styles.modalBtnTextCancel}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.modalSubmit]}
                onPress={submitPrescription}
                disabled={modalSubmitting}
              >
                <Text style={styles.modalBtnTextSubmit}>Submit & Complete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  listContainer: {
    paddingBottom: SPACING.lg,
    flexGrow: 1
  },
  header: {
    padding: SPACING.md
  },
  welcomeText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary
  },
  docName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 4,
    marginTop: SPACING.md,
    ...SHADOWS.sm
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6
  },
  tabButtonActive: {
    backgroundColor: COLORS.primary
  },
  tabText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: 'bold'
  },
  tabTextActive: {
    color: '#ffffff'
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%'
  },
  actionBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    marginLeft: 8,
    minWidth: 80,
    alignItems: 'center'
  },
  rejectBtn: {
    borderColor: COLORS.danger
  },
  acceptBtn: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary
  },
  actionBtnText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: 'bold'
  },
  rejectText: {
    color: COLORS.danger
  },
  acceptText: {
    color: '#ffffff'
  },
  presBtn: {
    width: '100%',
    height: 36,
    marginVertical: 0
  },
  emptyContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
    marginTop: SPACING.md
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.sm
  },
  emptyText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: SPACING.lg
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: SPACING.lg,
    ...SHADOWS.md
  },
  modalTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs
  },
  modalSub: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md
  },
  modalInput: {
    height: 120,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: SPACING.sm,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    textAlignVertical: 'top',
    marginBottom: SPACING.md
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  },
  modalBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    borderRadius: 6,
    marginLeft: 8
  },
  modalCancel: {
    borderWidth: 1,
    borderColor: COLORS.border
  },
  modalSubmit: {
    backgroundColor: COLORS.success
  },
  modalBtnTextCancel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs + 1,
    fontWeight: 'bold'
  },
  modalBtnTextSubmit: {
    color: '#ffffff',
    fontSize: FONT_SIZES.xs + 1,
    fontWeight: 'bold'
  }
});
