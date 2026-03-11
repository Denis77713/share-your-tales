import { ImageUpload } from '@features/image-upload/ui/image-upload'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreatePostMutation } from '@shared/api/graphql/generated'
import { Button, InputText } from '@shared/ui'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { View } from 'react-native'
import {
  createPostFormData,
  createPostSchema,
} from '../libs/validation'

export const CreatePostContent = () => {
  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: '',
      text: '',
    },
    mode: 'onBlur',
  })

  const [createPost] = useCreatePostMutation()
  const [imageUrl, setImageUrl] = useState('')

  const onSubmit = async (data: createPostFormData) => {
    console.log(123)
    try {
      const res = await createPost({
        variables: {
          mediaUrl: imageUrl,
          title: data.title,
          description: data.text,
        },
      })
      console.log(res)
    } catch (err) {
      console.log(err)
    }
  }
  console.log(errors)
  return (
    <View>
      <ImageUpload setImageUrl={setImageUrl} />
      <InputText control={control} name="title" />
      <InputText control={control} name="text" />
      <Button text="Publish" onPress={handleSubmit(onSubmit)} />
    </View>
  )
}
