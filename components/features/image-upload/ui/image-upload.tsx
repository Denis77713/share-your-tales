import { api } from '@shared/api'
import { UploadIcon } from '@shared/assets'
import { useAppTheme, useTheme } from '@shared/hooks'
import { useAppSelector } from '@shared/store'
import * as ImagePicker from 'expo-image-picker'
import React, { useEffect, useState } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { getStyles } from './image-upload.style'

interface ImageUploadProps {
  setImageUrl: React.Dispatch<React.SetStateAction<string>>

  onImageSelected?: (image: ImagePicker.ImagePickerAsset) => void
  onUploadSuccess?: (url: string) => void
  onUploadError?: (error: string) => void
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  setImageUrl,
  onImageSelected,
  onUploadSuccess,
  onUploadError,
}) => {
  const [selectedImage, setSelectedImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const styles = useTheme(getStyles)

  const uploadImageToServer = async (
    image: ImagePicker.ImagePickerAsset,
  ) => {
    setUploading(true)
    setError(null)

    try {
      const fileExtension = image.uri.split('.').pop() || 'jpg'
      const imageName =
        image.fileName || `photo_${Date.now()}.${fileExtension}`

      const signedUrlResponse = await api.get(
        `/v1/aws/signed-url?fileName=${encodeURIComponent(imageName)}&fileCategory=POSTS`,
      )

      const uploadUrl = signedUrlResponse.data
      setImageUrl(uploadUrl)
      const fileData = await fetch(image.uri)
      const fileBlob = await fileData.blob()

      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        body: fileBlob,
        headers: {
          'Content-Type': image.type || `image/${fileExtension}`,
        },
      })

      if (uploadResponse.ok) {
        const finalUrl = uploadUrl.split('?')[0]
        onUploadSuccess?.(finalUrl)
      } else {
        throw new Error(`Ошибка загрузки: ${uploadResponse.status}`)
      }
    } catch (err: any) {
      console.log('Ошибка:', err)

      let errorMessage = 'Ошибка загрузки фото'

      if (err.response?.status === 422) {
        errorMessage = 'Неподдерживаемый формат файла'
      } else if (
        err.message === 'Network Error' ||
        err.message.includes('Network request failed')
      ) {
        errorMessage = 'Нет соединения с сервером'
      }

      setError(errorMessage)
      onUploadError?.(errorMessage)
    } finally {
      setUploading(false)
    }
  }

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!permissionResult.granted) {
      alert('I need access to the gallery to upload an image.')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
      base64: false,
    })

    if (!result.canceled && result.assets[0]) {
      const image = result.assets[0]
      setSelectedImage(image)
      setError(null)
      onImageSelected?.(image)
      await uploadImageToServer(image)
    }
  }
  const { theme } = useAppTheme()
  const clearImg = useAppSelector(
    (state) => state.imageUploadSlice.isUploading,
  )
  useEffect(() => {
    setSelectedImage(null)
    setImageUrl('')
    setUploading(false)
    setError(null)
  }, [clearImg])

  return (
    <TouchableOpacity
      style={
        selectedImage ? styles.containerWithImage : styles.container
      }
      onPress={pickImage}
      activeOpacity={0.7}
      disabled={uploading}
    >
      {uploading ? (
        <View style={styles.placeholder}>
          <Text style={styles.text}>loading...</Text>
        </View>
      ) : error ? (
        <View
          style={[styles.placeholder, { backgroundColor: '#ffeeee' }]}
        >
          <Text style={{ color: 'red' }}>Ошибка</Text>
          <Text style={{ fontSize: 12, color: 'red' }}>{error}</Text>
        </View>
      ) : selectedImage ? (
        <Image
          source={{ uri: selectedImage.uri }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <UploadIcon
            width={36}
            height={36}
            fill={theme.control.imageUpload.icon}
          />
          <Text style={styles.text}>Upload your photo here</Text>
        </View>
      )}
    </TouchableOpacity>
  )
}
