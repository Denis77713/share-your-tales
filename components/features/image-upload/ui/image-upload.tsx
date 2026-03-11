import { PlusIcon } from '@shared/assets'
import { useTheme } from '@shared/hooks'
import * as ImagePicker from 'expo-image-picker'
import React, { useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { getStyles } from './image-upload.style'

interface ImageUploadProps {
  onImageSelected?: (image: ImagePicker.ImagePickerAsset) => void
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageSelected,
}) => {
  const [selectedImage, setSelectedImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null)
  const styles = useTheme(getStyles)

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!permissionResult.granted) {
      alert('Нужен доступ к галерее')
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
      onImageSelected?.(image)
    }
  }
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={pickImage}
      activeOpacity={0.7}
    >
      {selectedImage ? (
        <Image
          source={{ uri: selectedImage.uri }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <PlusIcon width={40} height={40} color="#999" />
        </View>
      )}
    </TouchableOpacity>
  )
}
