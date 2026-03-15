import { ImageUpload } from '@features/image-upload/ui/image-upload'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreatePostMutation } from '@shared/api/graphql/generated'
import { UploadIcon } from '@shared/assets'
import { useAppTheme, useTheme } from '@shared/hooks'
import { Button, InputText } from '@shared/ui'
import { ErrorMessage } from '@shared/ui/error-message/error-message'
import { router } from 'expo-router'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Text, View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import {
  createPostFormData,
  createPostSchema,
} from '../libs/validation'
import { getStyles, getStylesImg } from './create-post-content.style'

export const CreatePostContent = () => {
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: '',
      text: '',
    },
    mode: 'onSubmit',
  })

  const [createPost, { loading }] = useCreatePostMutation()
  const [imageUrl, setImageUrl] = useState('')

  const onSubmit = async (data: createPostFormData) => {
    if (imageUrl.length !== 0) {
      try {
        const res = await createPost({
          variables: {
            mediaUrl: imageUrl,
            title: data.title,
            description: data.text,
          },
        })
        router.push('/(tabs)/my-posts')
        console.log(res)
      } catch (err) {
        console.log(JSON.stringify(err, null, 2))
      }
    }
  }
  const styles = useTheme(getStyles)
  const stylesImg = useTheme(getStylesImg)
  const { theme } = useAppTheme()
  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      bottomOffset={0}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.wrapper}>
        <View style={styles.imgWrapper}>
          <ImageUpload
            styles={stylesImg}
            setImageUrl={setImageUrl}
            fileCategory="POSTS"
            iconComponent={
              <View style={stylesImg.placeholder}>
                <UploadIcon
                  width={36}
                  height={36}
                  fill={theme.control.imageUpload.icon}
                />
                <Text style={stylesImg.text}>
                  Upload your photo here
                </Text>
              </View>
            }
          />
        </View>
        <InputText
          style={styles.inputTop}
          label="Title"
          placeholder="Enter title of post"
          control={control}
          name="title"
        />
        <InputText
          heightInput={false}
          multiline={true}
          style={styles.inputBottom}
          label="Post"
          placeholder="Enter your post"
          control={control}
          name="text"
        />
        {imageUrl.length === 0 && isValid && (
          <ErrorMessage
            style={styles.error}
            errorText={'Upload your photo'}
          />
        )}
        <Button
          isLoading={loading}
          text="Publish"
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </KeyboardAwareScrollView>
  )
}
