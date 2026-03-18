import { updateUser } from '@features/auth'
import { ImageUpload } from '@features/image-upload/ui/image-upload'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  GenderType,
  useEditProfileMutation,
} from '@shared/api/graphql/generated'
import { PhotoCameraIcon } from '@shared/assets'
import { useAppTheme, useTheme } from '@shared/hooks'
import { useAppDispatch, useAppSelector } from '@shared/store'
import { InputText, PhoneInput, RadioButton } from '@shared/ui'
import { Avatar } from '@shared/uIkit'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { ScrollView, Text, View } from 'react-native'
import {
  userFormData,
  userSchema,
} from '../../model/edit-profile-schema'

import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import { DataPiker } from '../date-time-picker/date-time-picker'
import { getStyles, getStylesImg } from './edit-profile.style'

export const EditProfile = () => {
  const [editProfile] = useEditProfileMutation()
  const user = useAppSelector((state) => state.auth.user)
  const dispatch = useAppDispatch()
  const [imageUrl, setImageUrl] = useState('')
  const stylesImg = useTheme(getStylesImg)
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()
  const [date, setDate] = useState(new Date())
  const [open, setOpen] = useState(false)
  const submitProfile = useAppSelector(
    (state) => state.profileUploadSlice.isSubmitProfile,
  )
  const [checked, setChecked] = useState(
    GenderType.Female === user?.gender ? true : false,
  )

  const { control, setValue, watch, trigger } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: {
      avatarUrl: '',
      birthDate: '',
      country: '',
      email: '',
      firstName: '',
      gender: undefined,
      lastName: '',
      middleName: '',
      phone: '',
    },
    mode: 'onBlur',
  })

  const onSubmit = async (data: userFormData) => {
    const formatPhone = (phone: string | null | undefined) => {
      if (!phone) return undefined

      const digits = phone.replace(/\D/g, '')

      if (digits.length === 10) {
        return `+7${digits}`
      }

      if (digits.startsWith('7') && digits.length === 11) {
        return `+7${digits.slice(1)}`
      }

      if (phone.startsWith('+7')) {
        return phone
      }

      return undefined
    }

    try {
      let formattedBirthDate = data.birthDate
      if (data.birthDate && data.birthDate.includes('.')) {
        const [day, month, year] = data.birthDate.split('.')
        formattedBirthDate = `${year}-${month}-${day}`
      }

      const variables = {
        email: data.email ? data.email : String(user?.email),
        ...(imageUrl && { avatarUrl: imageUrl }),
        ...(data.birthDate && { birthDate: formattedBirthDate }),
        ...(data.country && { country: data.country }),
        ...(data.firstName && { firstName: data.firstName }),
        ...{
          gender: checked ? GenderType.Female : GenderType.Male,
        },
        ...(data.lastName && { lastName: data.lastName }),
        ...(data.middleName && { middleName: data.middleName }),
        ...(data.phone && { phone: formatPhone(data.phone) }),
      }

      const response = await editProfile({ variables })
      console.log(response)
      if (response.data?.userEditProfile.user) {
        dispatch(updateUser(response.data.userEditProfile.user))
      }
    } catch (err) {
      console.log(JSON.stringify(err, null, 2))
    }
  }

  useEffect(() => {
    const submitForm = async () => {
      if (submitProfile) {
        const isValid = await trigger()

        if (!isValid) {
          return
        }

        const formData = watch()
        await onSubmit(formData as userFormData)
      }
    }

    submitForm()
  }, [submitProfile])

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      bottomOffset={0}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.wrapper}
      >
        <ImageUpload
          styles={stylesImg}
          setImageUrl={setImageUrl}
          fileCategory="AVATARS"
          iconComponent={
            <>
              <View style={stylesImg.iconPhotoCameraIcon}>
                <PhotoCameraIcon fill={theme.icon.photoCamera.icon} />
              </View>
              <Avatar size="large" />
            </>
          }
          buttonClick={true}
        />
        <View style={styles.section}>
          <Text style={styles.title}>Personal info</Text>
          <InputText
            name="firstName"
            label="First name"
            placeholder="Enter your first name"
            control={control}
          />
          <InputText
            name="lastName"
            label="Last name"
            placeholder="Enter your last name"
            control={control}
          />
          <InputText
            name="middleName"
            label="Surname"
            placeholder="Enter your surname"
            control={control}
          />
        </View>
        <View style={styles.section}>
          <Text style={styles.title}>Gender</Text>
          <View style={[styles.gender, styles.mb]}>
            <RadioButton checked={!checked} setChecked={setChecked} />
            <Text style={styles.genderText}>Male</Text>
          </View>
          <View style={styles.gender}>
            <RadioButton checked={checked} setChecked={setChecked} />
            <Text style={styles.genderText}>Female</Text>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.title}>Date of birth</Text>
          <DataPiker
            date={date}
            setDate={setDate}
            open={open}
            setOpen={setOpen}
            setValue={setValue}
          />
          <InputText
            name="birthDate"
            label="B-day"
            placeholder="Enter B-day"
            control={control}
            onFocus={() => setOpen(true)}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.section}>
          <Text style={styles.title}>Account info</Text>
          <InputText
            name="email"
            label="E-mail"
            placeholder="example@example.com"
            control={control}
          />
          <PhoneInput
            name="phone"
            label="Phone number"
            placeholder="Enter your phone number"
            control={control}
          />

          <InputText
            name="country"
            label="Country"
            placeholder="Enter your country"
            control={control}
          />
        </View>
      </ScrollView>
    </KeyboardAwareScrollView>
  )
}
