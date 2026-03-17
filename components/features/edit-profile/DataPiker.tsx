import { useAppSelector } from '@shared/store'
import { format } from 'date-fns/format'
import React, { FC } from 'react'
import { UseFormSetValue } from 'react-hook-form'
import DatePicker from 'react-native-date-picker'

type DataPiker = {
  open: boolean
  setOpen: (open: boolean) => void
  date: Date
  setDate: (date: Date) => void
  setValue: UseFormSetValue
}

export const DataPiker: FC<DataPiker> = ({
  open,
  setOpen,
  date,
  setDate,
  setValue,
}) => {
  const theme = useAppSelector((state) => state.theme.id)
  console.log(date)

  return (
    <DatePicker
      modal
      open={open}
      date={date}
      mode="date"
      title={'Pick the date of your birth'}
      theme={theme === 'light' ? 'light' : 'dark'}
      onConfirm={(date) => {
        setOpen(false)
        setDate(date)
        setValue('birthDate', format(date, 'yyyy-MM-dd'))
      }}
      onCancel={() => {
        setOpen(false)
      }}
    />
  )
}
