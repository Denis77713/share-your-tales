import { useTheme } from '@shared/hooks'
import { useAppDispatch } from '@shared/store'
import { FC } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import { switchUpload } from '../model/image-upload-slice'
import { getStyles } from './image-modal.style'

type ImageModalProps = {
  pickImage: () => void
  takePhoto: () => void
  uploading: boolean
  isModal: boolean
  setIsModal: React.Dispatch<React.SetStateAction<boolean>>
}

export const ImageModal: FC<ImageModalProps> = ({
  pickImage,
  takePhoto,
  uploading,
  isModal,
  setIsModal,
}) => {
  const styles = useTheme(getStyles)
  const dispatch = useAppDispatch()

  return (
    <Modal
      visible={isModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setIsModal(false)}
      statusBarTranslucent={true}
    >
      <Pressable
        style={styles.wrapper}
        onPress={() => setIsModal(false)}
      >
        <View style={styles.modalContent}>
          <Pressable
            style={styles.button}
            onPress={() => {
              takePhoto()
              setIsModal(false)
            }}
          >
            <Text style={styles.text}>Take a Photo</Text>
          </Pressable>
          <Pressable
            style={styles.button}
            onPress={() => {
              pickImage()
              setIsModal(false)
            }}
          >
            <Text style={styles.text}>Choose from the library</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.mb]}
            onPress={() => dispatch(switchUpload())}
          >
            <Text style={[styles.text, styles.textRed]}>
              Delete photo
            </Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.last]}
            onPress={() => setIsModal(false)}
          >
            <Text style={styles.text}>Cancel</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  )
}
