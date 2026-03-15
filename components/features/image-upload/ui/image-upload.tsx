import { api } from '@shared/api'
import { UploadIcon } from '@shared/assets'
import { useAppTheme } from '@shared/hooks'
import { useAppSelector } from '@shared/store'
import * as ImagePicker from 'expo-image-picker'
import React, { useEffect, useState } from 'react'
import {
  Image,
  ImageStyle,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native'

interface ImageUploadProps {
  setImageUrl: React.Dispatch<React.SetStateAction<string>>
  fileCategory: 'POSTS' | 'AVATARS'
  styles: {
    container: ViewStyle
    containerWithImage: ViewStyle
    placeholder: ViewStyle
    image: ImageStyle
    text: TextStyle
  }
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  setImageUrl,
  fileCategory,
  styles,
}) => {
  const [selectedImage, setSelectedImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null)
  const [uploading, setUploading] = useState(false)

  const uploadImageToServer = async (
    image: ImagePicker.ImagePickerAsset,
  ) => {
    setUploading(true)

    try {
      const fileExtension = image.uri.split('.').pop() || 'jpg'
      const imageName =
        image.fileName || `photo_${Date.now()}.${fileExtension}`

      const signedUrlResponse = await api.get(
        `/v1/aws/signed-url?fileName=${encodeURIComponent(imageName)}&fileCategory=${fileCategory}`,
      )

      const uploadUrl = signedUrlResponse.data
      setImageUrl(uploadUrl)
      const fileData = await fetch(image.uri)
      const fileBlob = await fileData.blob()

      await fetch(uploadUrl, {
        method: 'PUT',
        body: fileBlob,
        headers: {
          'Content-Type': image.type || `image/${fileExtension}`,
        },
      })
    } catch (err: any) {
      console.log(err)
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
