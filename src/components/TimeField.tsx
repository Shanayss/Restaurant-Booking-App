import { useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Button from '@/components/Button';
import PickerField from '@/components/PickerField';

const ITEM_HEIGHT = 44;
const VISIBLE_ROWS = 5;

const HOURS = Array.from({ length: 12 }, (_, index) => String(index + 1));
const MINUTES = Array.from({ length: 12 }, (_, index) =>
  String(index * 5).padStart(2, '0'),
);
const PERIODS = ['AM', 'PM'];

interface TimeFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

interface WheelColumnProps {
  data: string[];
  selectedIndex: number;
  width: number;
  onSelect: (index: number) => void;
}

export function timeToMinutes(value: string) {
  const match = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(value);

  if (!match) {
    return -1;
  }

  const hour = Number(match[1]) % 12;
  const minute = Number(match[2]);
  return (hour + (match[3] === 'PM' ? 12 : 0)) * 60 + minute;
}

function WheelColumn({
  data,
  selectedIndex,
  width,
  onSelect,
}: WheelColumnProps) {
  const scrollRef = useRef<ScrollView>(null);

  const settle = (offset: number) => {
    const index = Math.round(offset / ITEM_HEIGHT);
    onSelect(Math.min(data.length - 1, Math.max(0, index)));
  };

  return (
    <View style={{ height: ITEM_HEIGHT * VISIBLE_ROWS, width }}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        contentContainerStyle={{ paddingVertical: ITEM_HEIGHT * 2 }}
        onLayout={() =>
          scrollRef.current?.scrollTo({
            y: selectedIndex * ITEM_HEIGHT,
            animated: false,
          })
        }
        onMomentumScrollEnd={(event) =>
          settle(event.nativeEvent.contentOffset.y)
        }
        onScrollEndDrag={(event) => settle(event.nativeEvent.contentOffset.y)}
      >
        {data.map((item, index) => (
          <Pressable
            key={item}
            style={styles.item}
            onPress={() => {
              onSelect(index);
              scrollRef.current?.scrollTo({
                y: index * ITEM_HEIGHT,
                animated: true,
              });
            }}
          >
            <Text
              style={[
                styles.itemText,
                index === selectedIndex && styles.itemTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

export default function TimeField({ label, value, onChange }: TimeFieldProps) {
  const [visible, setVisible] = useState(false);
  const [hourIndex, setHourIndex] = useState(6);
  const [minuteIndex, setMinuteIndex] = useState(0);
  const [periodIndex, setPeriodIndex] = useState(1);

  const openPicker = () => {
    const match = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(value);

    if (match) {
      setHourIndex(Number(match[1]) - 1);
      setMinuteIndex(Math.min(11, Math.round(Number(match[2]) / 5)));
      setPeriodIndex(match[3] === 'PM' ? 1 : 0);
    } else {
      setHourIndex(6);
      setMinuteIndex(0);
      setPeriodIndex(1);
    }

    setVisible(true);
  };

  const closePicker = () => setVisible(false);

  const confirm = () => {
    onChange(
      `${HOURS[hourIndex]}:${MINUTES[minuteIndex]} ${PERIODS[periodIndex]}`,
    );
    closePicker();
  };

  return (
    <>
      <PickerField
        label={label}
        iconName="time-outline"
        value={value}
        placeholder="Select a time"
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
            <Text style={styles.title}>Select time</Text>
            <View style={styles.wheels}>
              <View pointerEvents="none" style={styles.band} />
              <WheelColumn
                data={HOURS}
                selectedIndex={hourIndex}
                width={80}
                onSelect={setHourIndex}
              />
              <Text style={styles.colon}>:</Text>
              <WheelColumn
                data={MINUTES}
                selectedIndex={minuteIndex}
                width={80}
                onSelect={setMinuteIndex}
              />
              <WheelColumn
                data={PERIODS}
                selectedIndex={periodIndex}
                width={80}
                onSelect={setPeriodIndex}
              />
            </View>
            <Button
              title="Set Time"
              size="medium"
              style={styles.confirmButton}
              onPress={confirm}
            />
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
    alignItems: 'center',
  },
  title: {
    color: '#fffaf6',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  wheels: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  band: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: ITEM_HEIGHT * 2,
    height: ITEM_HEIGHT,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(207, 160, 74, 0.7)',
    backgroundColor: 'rgba(207, 160, 74, 0.08)',
  },
  colon: {
    color: '#fffaf6',
    fontSize: 24,
    fontWeight: '700',
  },
  item: {
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    color: '#7d8783',
    fontSize: 20,
  },
  itemTextActive: {
    color: '#CFA04A',
    fontSize: 24,
    fontWeight: '700',
  },
  confirmButton: {
    width: '100%',
    marginTop: 16,
  },
  cancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 4,
  },
  cancelText: {
    color: '#aab4b0',
    fontSize: 15,
  },
});
