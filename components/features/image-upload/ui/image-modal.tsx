import { useTheme } from '@shared/hooks'
import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'
import { getStyles } from './image-modal.style'

type ImageModalProps = {
  pickImage: () => void
  uploading: boolean
  isModal: boolean
  setIsModal: React.Dispatch<React.SetStateAction<boolean>>
}

export const ImageModal: FC<ImageModalProps> = ({
  pickImage,
  uploading,
  isModal,
  setIsModal,
}) => {
  const styles = useTheme(getStyles)

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={[styles.button, styles.middleButton]}
        onPress={pickImage}
        disabled={uploading}
      >
        <Text style={[styles.textTop, styles.text]}>Upload</Text>
      </Pressable>
    </View>
  )
}
