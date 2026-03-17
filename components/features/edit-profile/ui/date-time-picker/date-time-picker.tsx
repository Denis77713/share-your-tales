import DateTimePicker from '@react-native-community/datetimepicker'
import { useAppTheme, useTheme } from '@shared/hooks'
import { useAppSelector } from '@shared/store'
import { format } from 'date-fns'
import React, { FC, useState } from 'react'
import { Modal, Platform, Pressable, Text, View } from 'react-native'
import { getStyles } from './date-time-picker.style'

type DataPikerProps = {
  open: boolean
  setOpen: (open: boolean) => void
  date: Date
  setDate: (date: Date) => void
  setValue: any
}

export const DataPiker: FC<DataPikerProps> = ({
  open,
  setOpen,
  date,
  setDate,
  setValue,
}) => {
  const theme = useAppSelector((state) => state.theme.id)
  const { theme: themeColor } = useAppTheme()
  const [tempDate, setTempDate] = useState(date)
  const styles = useTheme(getStyles)
  const onChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setTempDate(selectedDate)
    }
  }

  const handleCancel = () => {
    setTempDate(date)
    setOpen(false)
  }

  const handleConfirm = () => {
    setDate(tempDate)
    setValue('birthDate', format(tempDate, 'dd.MM.yyyy'))
    setOpen(false)
  }

  if (Platform.OS !== 'ios') {
    if (!open) return null
    return (
      <View style={styles.wrapper}>
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setOpen(false)
            if (selectedDate) {
              setDate(selectedDate)
              setValue(
                'birthDate',
                format(selectedDate, 'dd.MM.yyyy'),
              )
            }
          }}
          themeVariant={theme === 'dark' ? 'dark' : 'light'}
        />
      </View>
    )
  }

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={handleCancel}
    >
      <View style={styles.opacity}>
        <View style={styles.inner}>
          <Text style={styles.title}>
            Pick the date of your birth
          </Text>

          <DateTimePicker
            testID="dateTimePicker"
            value={tempDate}
            mode="date"
            display="spinner"
            onChange={onChange}
            themeVariant={theme === 'dark' ? 'dark' : 'light'}
            style={styles.picker}
          />

          <View
            style={{
              bottom: -90,
              width: '110%',
              position: 'absolute',
            }}
          >
            <Pressable
              style={[styles.button, styles.topButton]}
              onPress={handleConfirm}
            >
              <Text style={[styles.text, styles.textTop]}>
                Confirm
              </Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.bottomButton]}
              onPress={handleCancel}
            >
              <Text style={[styles.text, styles.textBottom]}>
                Cancel
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  )
}
