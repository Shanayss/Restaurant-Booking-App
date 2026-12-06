import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import PickerField from '@/components/PickerField';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

interface DateFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

function toIso(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatDisplay(iso: string) {
  if (!iso) {
    return '';
  }

  const [year, month, day] = iso.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

export default function DateField({ label, value, onChange }: DateFieldProps) {
  const today = new Date();
  const todayIso = toIso(today.getFullYear(), today.getMonth(), today.getDate());
  const [visible, setVisible] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const openPicker = () => {
    const base = value ? new Date(`${value}T00:00:00`) : new Date();
    setViewYear(base.getFullYear());
    setViewMonth(base.getMonth());
    setVisible(true);
  };

  const closePicker = () => setVisible(false);

  const canGoPrevious =
    viewYear * 12 + viewMonth > today.getFullYear() * 12 + today.getMonth();

  const goPrevious = () => {
    if (!canGoPrevious) {
      return;
    }

    if (viewMonth === 0) {
      setViewYear(viewYear - 1);
      setViewMonth(11);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const goNext = () => {
    if (viewMonth === 11) {
      setViewYear(viewYear + 1);
      setViewMonth(0);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  return (
    <>
      <PickerField
        label={label}
        iconName="calendar-outline"
        value={formatDisplay(value)}
        placeholder="Select a date"
        onPress={openPicker}
      />
      <Modal
        transparent
        statusBarTranslucent
        animationType="fade"
        visible={visible}
        onRequestClose={closePicker}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closePicker} />
          <View style={styles.sheet}>
            <View style={styles.header}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Previous month"
                disabled={!canGoPrevious}
                hitSlop={8}
                style={[styles.navButton, !canGoPrevious && styles.navDisabled]}
                onPress={goPrevious}
              >
                <Ionicons name="chevron-back" size={22} color="#fffaf6" />
              </Pressable>
              <Text style={styles.monthTitle}>
                {MONTHS[viewMonth]} {viewYear}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Next month"
                hitSlop={8}
                style={styles.navButton}
                onPress={goNext}
              >
                <Ionicons name="chevron-forward" size={22} color="#fffaf6" />
              </Pressable>
            </View>

            <View style={styles.row}>
              {WEEKDAYS.map((weekday) => (
                <View key={weekday} style={styles.cell}>
                  <Text style={styles.weekday}>{weekday}</Text>
                </View>
              ))}
            </View>

            <View style={styles.row}>
              {cells.map((day, index) => {
                if (day === null) {
                  return <View key={`empty-${index}`} style={styles.cell} />;
                }

                const iso = toIso(viewYear, viewMonth, day);
                const disabled = iso < todayIso;
                const selected = iso === value;

                return (
                  <View key={iso} style={styles.cell}>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={formatDisplay(iso)}
                      disabled={disabled}
                      style={[
                        styles.day,
                        iso === todayIso && styles.today,
                        selected && styles.selectedDay,
                      ]}
                      onPress={() => {
                        onChange(iso);
                        closePicker();
                      }}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          disabled && styles.disabledText,
                          selected && styles.selectedText,
                        ]}
                      >
                        {day}
                      </Text>
                    </Pressable>
                  </View>
                );
              })}
            </View>

            <Pressable style={styles.cancelButton} onPress={closePicker}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  sheet: {
    backgroundColor: '#211614',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(104, 116, 109, 0.45)',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  navButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navDisabled: {
    opacity: 0.25,
  },
  monthTitle: {
    color: '#fffaf6',
    fontSize: 17,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: `${100 / 7}%`,
    alignItems: 'center',
    paddingVertical: 3,
  },
  weekday: {
    color: '#aab4b0',
    fontSize: 13,
    fontWeight: '600',
  },
  day: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  today: {
    borderWidth: 1,
    borderColor: '#CFA04A',
  },
  selectedDay: {
    backgroundColor: '#CFA04A',
  },
  dayText: {
    color: '#fffaf6',
    fontSize: 15,
  },
  disabledText: {
    color: '#5b6561',
  },
  selectedText: {
    color: '#101512',
    fontWeight: '700',
  },
  cancelButton: {
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  cancelText: {
    color: '#aab4b0',
    fontSize: 15,
  },
});
