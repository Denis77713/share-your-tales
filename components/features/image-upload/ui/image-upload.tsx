import { switchDisableSwipe } from '@entities/side-menu'
import { api } from '@shared/api'
import { useAppDispatch, useAppSelector } from '@shared/store'
import * as ImagePicker from 'expo-image-picker'
import React, { useEffect, useState } from 'react'
import {
  Alert,
  Image,
  ImageStyle,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native'
import { ImageModal } from './image-modal'

interface ImageUploadProps {
  setImageUrl: React.Dispatch<React.SetStateAction<string>>
  fileCategory: 'POSTS' | 'AVATARS'
  iconComponent: React.ReactNode
  styles: {
    container: ViewStyle
    containerWithImage: ViewStyle
    placeholder: ViewStyle
    image: ImageStyle
    text: TextStyle
  }
  buttonClick?: boolean
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  setImageUrl,
  fileCategory,
  styles,
  iconComponent,
  buttonClick = false,
}) => {
  const [selectedImage, setSelectedImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null)
  const [uploading, setUploading] = useState(false)
  const [isModal, setIsModal] = useState(false)
  const dispatch = useAppDispatch()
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

  const takePhoto = async () => {
    const cameraPermission =
      await ImagePicker.requestCameraPermissionsAsync()

    if (!cameraPermission.granted) {
      Alert.alert(
        'Permission required',
        'Camera access is needed to take photos',
      )
      return
    }

    const result = await ImagePicker.launchCameraAsync({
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

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!permissionResult.granted) {
      Alert.alert(
        'Permission required',
        'Gallery access is needed to select photos',
      )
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

  const clearImg = useAppSelector(
    (state) => state.imageUploadSlice.isUploading,
  )

  useEffect(() => {
    setSelectedImage(null)
    setImageUrl('')
    setUploading(false)
  }, [clearImg])

  useEffect(() => {
    dispatch(switchDisableSwipe(isModal))
  }, [isModal])

  return (
    <>
      <TouchableOpacity
        style={
          selectedImage ? styles.containerWithImage : styles.container
        }
        onPress={buttonClick ? () => setIsModal(true) : pickImage}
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
          iconComponent
        )}
      </TouchableOpacity>

      {isModal && buttonClick && (
        <ImageModal
          pickImage={pickImage}
          takePhoto={takePhoto}
          uploading={uploading}
          isModal={isModal}
          setIsModal={setIsModal}
        />
      )}
    </>
  )
}
