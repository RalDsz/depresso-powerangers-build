import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Card, Avatar, IconButton } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CALENDAR_WIDTH = Math.min(width - 20, 350); // Narrow calendar width
const CELL_WIDTH = (CALENDAR_WIDTH - 20) / 7; // 7 days in a week

const CalendarView = ({ appointments = [], onDateSelect, selectedDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentWeek, setCurrentWeek] = useState(0); // Week offset from current week

  // Get current week's dates
  const getWeekDates = (weekOffset = 0) => {
    const today = new Date();
    const currentDay = today.getDay();
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay; // Monday is start of week
    
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset + (weekOffset * 7));
    
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      weekDates.push(date);
    }
    return weekDates;
  };

  const weekDates = getWeekDates(currentWeek);
  const dayNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  // Get appointments for a specific date
  const getAppointmentsForDate = (date) => {
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return appointments.filter(app => app.date === dateString);
  };

  // Get appointment color based on therapist or mode
  const getAppointmentColor = (appointment, index) => {
    const colors = [
      '#613AF5', // UX4G Primary
      '#3C9718', // UX4G Success
      '#00AAFF', // UX4G Info
      '#6f42c1', // UX4G Purple
      '#fd7e14', // UX4G Orange
      '#B7131A', // UX4G Danger
    ];
    return colors[index % colors.length];
  };

  // Get appointment icon based on mode
  const getAppointmentIcon = (mode) => {
    switch (mode) {
      case 'virtual':
        return 'videocam';
      case 'in-person':
        return 'person';
      default:
        return 'event';
    }
  };

  const navigateWeek = (direction) => {
    setCurrentWeek(prev => direction === 'prev' ? prev - 1 : prev + 1);
  };

  const handleDatePress = (date) => {
    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    onDateSelect && onDateSelect(dateString);
  };

  const renderDayCell = (date, index) => {
    const appointmentsForDay = getAppointmentsForDate(date);
    const isSelected = selectedDate && selectedDate === `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const isToday = date.toDateString() === new Date().toDateString();
    const hasAppointments = appointmentsForDay.length > 0;

    return (
      <TouchableOpacity
        key={`day-${index}`}
        style={[
          styles.dayCell,
          isSelected && styles.selectedDay,
          isToday && styles.todayCell,
          hasAppointments && styles.appointmentDay,
        ]}
        onPress={() => handleDatePress(date)}
      >
        <Text style={[
          styles.dayText,
          isSelected && styles.selectedDayText,
          isToday && styles.todayText,
          hasAppointments && styles.appointmentDayText,
        ]}>
          {date.getDate()}
        </Text>
        
        {/* Appointment indicators */}
        {hasAppointments && (
          <View style={styles.appointmentIndicators}>
            {appointmentsForDay.slice(0, 2).map((appointment, appIndex) => (
              <View
                key={appointment._id}
                style={[
                  styles.appointmentDot,
                  { backgroundColor: getAppointmentColor(appointment, appIndex) }
                ]}
              />
            ))}
            {appointmentsForDay.length > 2 && (
              <Text style={styles.moreDots}>+{appointmentsForDay.length - 2}</Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <Card style={styles.calendarCard}>
      {/* Header with week navigation */}
      <View style={styles.calendarHeader}>
        <IconButton
          icon="chevron-left"
          size={20}
          onPress={() => navigateWeek('prev')}
        />
        <Text style={styles.weekText}>
          Week of {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </Text>
        <IconButton
          icon="chevron-right"
          size={20}
          onPress={() => navigateWeek('next')}
        />
      </View>

      {/* Day names header */}
      <View style={styles.dayNamesRow}>
        {dayNames.map((day, index) => (
          <View key={day} style={styles.dayNameCell}>
            <Text style={styles.dayNameText}>{day}</Text>
          </View>
        ))}
      </View>

      {/* Week grid */}
      <View style={styles.weekGrid}>
        {weekDates.map((date, index) => renderDayCell(date, index))}
      </View>

      {/* Appointment count indicator */}
      <View style={styles.appointmentSummary}>
        <Text style={styles.summaryText}>
          {appointments.filter(app => {
            const appDate = new Date(app.date);
            return appDate >= weekDates[0] && appDate <= weekDates[6];
          }).length} appointments this week
        </Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  calendarCard: {
    width: CALENDAR_WIDTH,
    margin: 8,
    borderRadius: 6, // UX4G border-radius (0.375rem = 6px)
    padding: 16, // UX4G card padding
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#dee2e6', // UX4G border color
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16, // UX4G spacing
    height: 32,
  },
  weekText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#613AF5', // UX4G Primary
    textAlign: 'center',
    flex: 1,
    fontFamily: 'Inter', // Inter font
    lineHeight: 20,
    letterSpacing: -0.2,
  },
  dayNamesRow: {
    flexDirection: 'row',
    marginBottom: 8, // UX4G spacing
    height: 24,
  },
  dayNameCell: {
    width: CELL_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    height: 24,
  },
  dayNameText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#666',
    fontFamily: 'Inter', // Inter font
    lineHeight: 16,
    letterSpacing: 0,
  },
  weekGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16, // UX4G spacing
  },
  dayCell: {
    width: CELL_WIDTH,
    height: CELL_WIDTH,
    padding: 8, // UX4G padding
    borderWidth: 1,
    borderColor: '#dee2e6', // UX4G border color
    backgroundColor: '#fff',
    borderRadius: 4, // UX4G border-radius-sm (0.25rem = 4px)
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  selectedDay: {
    backgroundColor: '#e3f2fd',
    borderColor: '#3b82f6',
    borderWidth: 2,
    shadowColor: '#3b82f6',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  todayCell: {
    backgroundColor: '#fff3e0',
    borderColor: '#613AF5', // UX4G Primary
    borderWidth: 2,
    shadowColor: '#613AF5',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  appointmentDay: {
    backgroundColor: '#f8f9fa',
    borderColor: '#613AF5', // UX4G Primary
    borderWidth: 1.5,
    shadowColor: '#613AF5',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  dayText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
    fontFamily: 'Inter', // Inter font
    lineHeight: 16,
    letterSpacing: 0,
  },
  selectedDayText: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  todayText: {
    color: '#613AF5', // UX4G Primary
    fontWeight: 'bold',
  },
  appointmentDayText: {
    color: '#613AF5', // UX4G Primary
    fontWeight: 'bold',
  },
  appointmentIndicators: {
    position: 'absolute',
    bottom: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  appointmentDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 1,
    marginVertical: 1,
  },
  moreDots: {
    fontSize: 7,
    color: '#613AF5', // UX4G Primary
    fontWeight: 'bold',
    marginLeft: 2,
  },
  appointmentSummary: {
    marginTop: 4,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    alignItems: 'center',
    height: 20,
  },
  summaryText: {
    fontSize: 10,
    color: '#666',
    fontWeight: '500',
    fontFamily: 'Inter', // Inter font
    lineHeight: 14,
    letterSpacing: 0,
  },
});

export default CalendarView;