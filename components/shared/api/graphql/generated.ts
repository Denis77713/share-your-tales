import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type CreatePostRequest = {
  description: Scalars['String']['input'];
  mediaUrl: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type DeletePostResponse = {
  __typename?: 'DeletePostResponse';
  id: Scalars['String']['output'];
  ok: Scalars['Boolean']['output'];
};

export type EditPostRequest = {
  description?: InputMaybe<Scalars['String']['input']>;
  /** post id */
  id: Scalars['String']['input'];
  mediaUrl?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type EditProfileProblemUnion = EmailAlreadyUsedProblem | PhoneAlreadyUsedProblem;

export type EditProfileRequest = {
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  /** ex. 1996-09-23 */
  birthDate?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<GenderType>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  middleName?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type EditProfileResponse = {
  __typename?: 'EditProfileResponse';
  problem?: Maybe<EditProfileProblemUnion>;
  user?: Maybe<UserModel>;
};

export type EmailAlreadyUsedProblem = {
  __typename?: 'EmailAlreadyUsedProblem';
  message: Scalars['String']['output'];
};

export type EmailOrPasswordIncorrectProblem = {
  __typename?: 'EmailOrPasswordIncorrectProblem';
  message: Scalars['String']['output'];
};

export type FindFavouritePostsPaginationResponse = {
  __typename?: 'FindFavouritePostsPaginationResponse';
  data?: Maybe<Array<PostModel>>;
  pageInfo?: Maybe<PageAfterCursorInfo>;
};

export type FindFavouritePostsRequest = {
  afterCursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type FindMyPostsPaginationResponse = {
  __typename?: 'FindMyPostsPaginationResponse';
  data?: Maybe<Array<PostModel>>;
  pageInfo?: Maybe<PageAfterCursorInfo>;
};

export type FindMyPostsRequest = {
  afterCursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type FindPostsPaginationResponse = {
  __typename?: 'FindPostsPaginationResponse';
  data?: Maybe<Array<PostModel>>;
  pageInfo?: Maybe<PageAfterCursorInfo>;
};

export type FindPostsRequest = {
  afterCursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  type: PostFilterType;
};

export enum GenderType {
  Female = 'FEMALE',
  Male = 'MALE'
}

export type Mutation = {
  __typename?: 'Mutation';
  postCreate: PostModel;
  postDelete: DeletePostResponse;
  postEdit: PostModel;
  postLike: PostModel;
  postUnlike: PostModel;
  userEditProfile: EditProfileResponse;
  userSignIn: SignInResponse;
  userSignUp: SignUpResponse;
};


export type MutationPostCreateArgs = {
  input: CreatePostRequest;
};


export type MutationPostDeleteArgs = {
  input: PostIdRequest;
};


export type MutationPostEditArgs = {
  input: EditPostRequest;
};


export type MutationPostLikeArgs = {
  input: PostIdRequest;
};


export type MutationPostUnlikeArgs = {
  input: PostIdRequest;
};


export type MutationUserEditProfileArgs = {
  input: EditProfileRequest;
};


export type MutationUserSignInArgs = {
  input: SignInRequest;
};


export type MutationUserSignUpArgs = {
  input: SignUpRequest;
};

export type PageAfterCursorInfo = {
  __typename?: 'PageAfterCursorInfo';
  afterCursor?: Maybe<Scalars['String']['output']>;
  count: Scalars['Float']['output'];
  perPage: Scalars['Float']['output'];
};

export type PhoneAlreadyUsedProblem = {
  __typename?: 'PhoneAlreadyUsedProblem';
  message: Scalars['String']['output'];
};

export enum PostFilterType {
  New = 'NEW',
  Top = 'TOP'
}

export type PostIdRequest = {
  /** post id */
  id: Scalars['String']['input'];
};

export type PostModel = {
  __typename?: 'PostModel';
  author: UserModel;
  authorId: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  deletedAt?: Maybe<Scalars['String']['output']>;
  description: Scalars['String']['output'];
  /** ex. 2cdc8ab1-6d50-49cc-ba14-54e4ac7ec231 */
  id: Scalars['String']['output'];
  isLiked: Scalars['Boolean']['output'];
  likesCount: Scalars['Float']['output'];
  mediaUrl: Scalars['String']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  favouritePosts: FindFavouritePostsPaginationResponse;
  myPosts: FindMyPostsPaginationResponse;
  post: PostModel;
  posts: FindPostsPaginationResponse;
  userMe: UserModel;
};


export type QueryFavouritePostsArgs = {
  input: FindFavouritePostsRequest;
};


export type QueryMyPostsArgs = {
  input: FindMyPostsRequest;
};


export type QueryPostArgs = {
  input: PostIdRequest;
};


export type QueryPostsArgs = {
  input: FindPostsRequest;
};

export type SignInRequest = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type SignInResponse = {
  __typename?: 'SignInResponse';
  problem?: Maybe<EmailOrPasswordIncorrectProblem>;
  token?: Maybe<Scalars['String']['output']>;
  user?: Maybe<UserModel>;
};

export type SignUpRequest = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  passwordConfirm: Scalars['String']['input'];
};

export type SignUpResponse = {
  __typename?: 'SignUpResponse';
  problem?: Maybe<EmailAlreadyUsedProblem>;
  token?: Maybe<Scalars['String']['output']>;
  user?: Maybe<UserModel>;
};

export type UserModel = {
  __typename?: 'UserModel';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  birthDate?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['String']['output'];
  deletedAt?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  /** ex. 2cdc8ab1-6d50-49cc-ba14-54e4ac7ec231 */
  id: Scalars['String']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
  middleName?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['String']['output'];
};

export type CreatePostMutationVariables = Exact<{
  title: Scalars['String']['input'];
  description: Scalars['String']['input'];
  mediaUrl: Scalars['String']['input'];
}>;


export type CreatePostMutation = { __typename?: 'Mutation', postCreate: { __typename?: 'PostModel', id: string, title: string, description: string, mediaUrl: string, likesCount: number, isLiked: boolean, authorId: string, createdAt: string, updatedAt: string, deletedAt?: string | null, author: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } } };

export type DeletePostMutationVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type DeletePostMutation = { __typename?: 'Mutation', postDelete: { __typename?: 'DeletePostResponse', id: string, ok: boolean } };

export type LikePostMutationVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type LikePostMutation = { __typename?: 'Mutation', postLike: { __typename?: 'PostModel', id: string, title: string, description: string, mediaUrl: string, likesCount: number, isLiked: boolean, authorId: string, createdAt: string, updatedAt: string, deletedAt?: string | null, author: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } } };

export type UnlikePostMutationVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type UnlikePostMutation = { __typename?: 'Mutation', postUnlike: { __typename?: 'PostModel', id: string, title: string, description: string, mediaUrl: string, likesCount: number, isLiked: boolean, authorId: string, createdAt: string, updatedAt: string, deletedAt?: string | null, author: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } } };

export type SignInMutationVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
}>;


export type SignInMutation = { __typename?: 'Mutation', userSignIn: { __typename?: 'SignInResponse', token?: string | null, problem?: { __typename?: 'EmailOrPasswordIncorrectProblem', message: string } | null, user?: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } | null } };

export type SignUpMutationVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  passwordConfirm: Scalars['String']['input'];
}>;


export type SignUpMutation = { __typename?: 'Mutation', userSignUp: { __typename?: 'SignUpResponse', token?: string | null, problem?: { __typename?: 'EmailAlreadyUsedProblem', message: string } | null, user?: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } | null } };

export type EditProfileMutationVariables = Exact<{
  avatarUrl?: InputMaybe<Scalars['String']['input']>;
  birthDate?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<GenderType>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  middleName?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['String']['input']>;
}>;


export type EditProfileMutation = { __typename?: 'Mutation', userEditProfile: { __typename?: 'EditProfileResponse', problem?:
      | { __typename: 'EmailAlreadyUsedProblem', message: string }
      | { __typename: 'PhoneAlreadyUsedProblem', message: string }
     | null, user?: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } | null } };

export type GetFavouritePostsQueryVariables = Exact<{
  afterCursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetFavouritePostsQuery = { __typename?: 'Query', favouritePosts: { __typename?: 'FindFavouritePostsPaginationResponse', data?: Array<{ __typename?: 'PostModel', id: string, title: string, description: string, mediaUrl: string, likesCount: number, isLiked: boolean, authorId: string, createdAt: string, updatedAt: string, deletedAt?: string | null, author: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } }> | null, pageInfo?: { __typename?: 'PageAfterCursorInfo', afterCursor?: string | null, count: number, perPage: number } | null } };

export type GetMyPostsQueryVariables = Exact<{
  afterCursor?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetMyPostsQuery = { __typename?: 'Query', myPosts: { __typename?: 'FindMyPostsPaginationResponse', data?: Array<{ __typename?: 'PostModel', id: string, title: string, description: string, mediaUrl: string, likesCount: number, isLiked: boolean, authorId: string, createdAt: string, updatedAt: string, deletedAt?: string | null, author: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } }> | null, pageInfo?: { __typename?: 'PageAfterCursorInfo', afterCursor?: string | null, count: number, perPage: number } | null } };

export type GetPostQueryVariables = Exact<{
  id: Scalars['String']['input'];
}>;


export type GetPostQuery = { __typename?: 'Query', post: { __typename?: 'PostModel', id: string, title: string, description: string, mediaUrl: string, likesCount: number, isLiked: boolean, authorId: string, createdAt: string, updatedAt: string, deletedAt?: string | null, author: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } } };

export type GetPostsQueryVariables = Exact<{
  type: PostFilterType;
  limit?: InputMaybe<Scalars['Int']['input']>;
  afterCursor?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetPostsQuery = { __typename?: 'Query', posts: { __typename?: 'FindPostsPaginationResponse', data?: Array<{ __typename?: 'PostModel', id: string, title: string, description: string, mediaUrl: string, likesCount: number, isLiked: boolean, authorId: string, createdAt: string, updatedAt: string, deletedAt?: string | null, author: { __typename?: 'UserModel', id: string, email: string, firstName?: string | null, lastName?: string | null, middleName?: string | null, avatarUrl?: string | null, birthDate?: string | null, country?: string | null, gender?: string | null, phone?: string | null, createdAt: string, updatedAt: string, deletedAt?: string | null } }> | null, pageInfo?: { __typename?: 'PageAfterCursorInfo', afterCursor?: string | null, count: number, perPage: number } | null } };


export const CreatePostDocument = gql`
    mutation CreatePost($title: String!, $description: String!, $mediaUrl: String!) {
  postCreate(
    input: {title: $title, description: $description, mediaUrl: $mediaUrl}
  ) {
    id
    title
    description
    mediaUrl
    likesCount
    isLiked
    authorId
    author {
      id
      email
      firstName
      lastName
      middleName
      avatarUrl
      birthDate
      country
      gender
      phone
      createdAt
      updatedAt
      deletedAt
    }
    createdAt
    updatedAt
    deletedAt
  }
}
    `;
export type CreatePostMutationFn = Apollo.MutationFunction<CreatePostMutation, CreatePostMutationVariables>;

/**
 * __useCreatePostMutation__
 *
 * To run a mutation, you first call `useCreatePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreatePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createPostMutation, { data, loading, error }] = useCreatePostMutation({
 *   variables: {
 *      title: // value for 'title'
 *      description: // value for 'description'
 *      mediaUrl: // value for 'mediaUrl'
 *   },
 * });
 */
export function useCreatePostMutation(baseOptions?: Apollo.MutationHookOptions<CreatePostMutation, CreatePostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreatePostMutation, CreatePostMutationVariables>(CreatePostDocument, options);
      }
export type CreatePostMutationHookResult = ReturnType<typeof useCreatePostMutation>;
export type CreatePostMutationResult = Apollo.MutationResult<CreatePostMutation>;
export type CreatePostMutationOptions = Apollo.BaseMutationOptions<CreatePostMutation, CreatePostMutationVariables>;
export const DeletePostDocument = gql`
    mutation DeletePost($id: String!) {
  postDelete(input: {id: $id}) {
    id
    ok
  }
}
    `;
export type DeletePostMutationFn = Apollo.MutationFunction<DeletePostMutation, DeletePostMutationVariables>;

/**
 * __useDeletePostMutation__
 *
 * To run a mutation, you first call `useDeletePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeletePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deletePostMutation, { data, loading, error }] = useDeletePostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useDeletePostMutation(baseOptions?: Apollo.MutationHookOptions<DeletePostMutation, DeletePostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeletePostMutation, DeletePostMutationVariables>(DeletePostDocument, options);
      }
export type DeletePostMutationHookResult = ReturnType<typeof useDeletePostMutation>;
export type DeletePostMutationResult = Apollo.MutationResult<DeletePostMutation>;
export type DeletePostMutationOptions = Apollo.BaseMutationOptions<DeletePostMutation, DeletePostMutationVariables>;
export const LikePostDocument = gql`
    mutation LikePost($id: String!) {
  postLike(input: {id: $id}) {
    id
    title
    description
    mediaUrl
    likesCount
    isLiked
    authorId
    author {
      id
      email
      firstName
      lastName
      middleName
      avatarUrl
      birthDate
      country
      gender
      phone
      createdAt
      updatedAt
      deletedAt
    }
    createdAt
    updatedAt
    deletedAt
  }
}
    `;
export type LikePostMutationFn = Apollo.MutationFunction<LikePostMutation, LikePostMutationVariables>;

/**
 * __useLikePostMutation__
 *
 * To run a mutation, you first call `useLikePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLikePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [likePostMutation, { data, loading, error }] = useLikePostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useLikePostMutation(baseOptions?: Apollo.MutationHookOptions<LikePostMutation, LikePostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LikePostMutation, LikePostMutationVariables>(LikePostDocument, options);
      }
export type LikePostMutationHookResult = ReturnType<typeof useLikePostMutation>;
export type LikePostMutationResult = Apollo.MutationResult<LikePostMutation>;
export type LikePostMutationOptions = Apollo.BaseMutationOptions<LikePostMutation, LikePostMutationVariables>;
export const UnlikePostDocument = gql`
    mutation UnlikePost($id: String!) {
  postUnlike(input: {id: $id}) {
    id
    title
    description
    mediaUrl
    likesCount
    isLiked
    authorId
    author {
      id
      email
      firstName
      lastName
      middleName
      avatarUrl
      birthDate
      country
      gender
      phone
      createdAt
      updatedAt
      deletedAt
    }
    createdAt
    updatedAt
    deletedAt
  }
}
    `;
export type UnlikePostMutationFn = Apollo.MutationFunction<UnlikePostMutation, UnlikePostMutationVariables>;

/**
 * __useUnlikePostMutation__
 *
 * To run a mutation, you first call `useUnlikePostMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUnlikePostMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [unlikePostMutation, { data, loading, error }] = useUnlikePostMutation({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useUnlikePostMutation(baseOptions?: Apollo.MutationHookOptions<UnlikePostMutation, UnlikePostMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UnlikePostMutation, UnlikePostMutationVariables>(UnlikePostDocument, options);
      }
export type UnlikePostMutationHookResult = ReturnType<typeof useUnlikePostMutation>;
export type UnlikePostMutationResult = Apollo.MutationResult<UnlikePostMutation>;
export type UnlikePostMutationOptions = Apollo.BaseMutationOptions<UnlikePostMutation, UnlikePostMutationVariables>;
export const SignInDocument = gql`
    mutation SignIn($email: String!, $password: String!) {
  userSignIn(input: {email: $email, password: $password}) {
    problem {
      message
    }
    token
    user {
      id
      email
      firstName
      lastName
      middleName
      avatarUrl
      birthDate
      country
      gender
      phone
      createdAt
      updatedAt
      deletedAt
    }
  }
}
    `;
export type SignInMutationFn = Apollo.MutationFunction<SignInMutation, SignInMutationVariables>;

/**
 * __useSignInMutation__
 *
 * To run a mutation, you first call `useSignInMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignInMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signInMutation, { data, loading, error }] = useSignInMutation({
 *   variables: {
 *      email: // value for 'email'
 *      password: // value for 'password'
 *   },
 * });
 */
export function useSignInMutation(baseOptions?: Apollo.MutationHookOptions<SignInMutation, SignInMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SignInMutation, SignInMutationVariables>(SignInDocument, options);
      }
export type SignInMutationHookResult = ReturnType<typeof useSignInMutation>;
export type SignInMutationResult = Apollo.MutationResult<SignInMutation>;
export type SignInMutationOptions = Apollo.BaseMutationOptions<SignInMutation, SignInMutationVariables>;
export const SignUpDocument = gql`
    mutation SignUp($email: String!, $password: String!, $passwordConfirm: String!) {
  userSignUp(
    input: {email: $email, password: $password, passwordConfirm: $passwordConfirm}
  ) {
    problem {
      message
    }
    token
    user {
      id
      email
      firstName
      lastName
      middleName
      avatarUrl
      birthDate
      country
      gender
      phone
      createdAt
      updatedAt
      deletedAt
    }
  }
}
    `;
export type SignUpMutationFn = Apollo.MutationFunction<SignUpMutation, SignUpMutationVariables>;

/**
 * __useSignUpMutation__
 *
 * To run a mutation, you first call `useSignUpMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignUpMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signUpMutation, { data, loading, error }] = useSignUpMutation({
 *   variables: {
 *      email: // value for 'email'
 *      password: // value for 'password'
 *      passwordConfirm: // value for 'passwordConfirm'
 *   },
 * });
 */
export function useSignUpMutation(baseOptions?: Apollo.MutationHookOptions<SignUpMutation, SignUpMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SignUpMutation, SignUpMutationVariables>(SignUpDocument, options);
      }
export type SignUpMutationHookResult = ReturnType<typeof useSignUpMutation>;
export type SignUpMutationResult = Apollo.MutationResult<SignUpMutation>;
export type SignUpMutationOptions = Apollo.BaseMutationOptions<SignUpMutation, SignUpMutationVariables>;
export const EditProfileDocument = gql`
    mutation EditProfile($avatarUrl: String, $birthDate: String, $country: String, $email: String!, $firstName: String, $gender: GenderType, $lastName: String, $middleName: String, $phone: String) {
  userEditProfile(
    input: {avatarUrl: $avatarUrl, birthDate: $birthDate, country: $country, email: $email, firstName: $firstName, gender: $gender, lastName: $lastName, middleName: $middleName, phone: $phone}
  ) {
    problem {
      __typename
      ... on EmailAlreadyUsedProblem {
        message
      }
      ... on PhoneAlreadyUsedProblem {
        message
      }
    }
    user {
      id
      email
      firstName
      lastName
      middleName
      avatarUrl
      birthDate
      country
      gender
      phone
      createdAt
      updatedAt
      deletedAt
    }
  }
}
    `;
export type EditProfileMutationFn = Apollo.MutationFunction<EditProfileMutation, EditProfileMutationVariables>;

/**
 * __useEditProfileMutation__
 *
 * To run a mutation, you first call `useEditProfileMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useEditProfileMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [editProfileMutation, { data, loading, error }] = useEditProfileMutation({
 *   variables: {
 *      avatarUrl: // value for 'avatarUrl'
 *      birthDate: // value for 'birthDate'
 *      country: // value for 'country'
 *      email: // value for 'email'
 *      firstName: // value for 'firstName'
 *      gender: // value for 'gender'
 *      lastName: // value for 'lastName'
 *      middleName: // value for 'middleName'
 *      phone: // value for 'phone'
 *   },
 * });
 */
export function useEditProfileMutation(baseOptions?: Apollo.MutationHookOptions<EditProfileMutation, EditProfileMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<EditProfileMutation, EditProfileMutationVariables>(EditProfileDocument, options);
      }
export type EditProfileMutationHookResult = ReturnType<typeof useEditProfileMutation>;
export type EditProfileMutationResult = Apollo.MutationResult<EditProfileMutation>;
export type EditProfileMutationOptions = Apollo.BaseMutationOptions<EditProfileMutation, EditProfileMutationVariables>;
export const GetFavouritePostsDocument = gql`
    query GetFavouritePosts($afterCursor: String, $limit: Int = 10) {
  favouritePosts(input: {afterCursor: $afterCursor, limit: $limit}) {
    data {
      id
      title
      description
      mediaUrl
      likesCount
      isLiked
      authorId
      author {
        id
        email
        firstName
        lastName
        middleName
        avatarUrl
        birthDate
        country
        gender
        phone
        createdAt
        updatedAt
        deletedAt
      }
      createdAt
      updatedAt
      deletedAt
    }
    pageInfo {
      afterCursor
      count
      perPage
    }
  }
}
    `;

/**
 * __useGetFavouritePostsQuery__
 *
 * To run a query within a React component, call `useGetFavouritePostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetFavouritePostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetFavouritePostsQuery({
 *   variables: {
 *      afterCursor: // value for 'afterCursor'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useGetFavouritePostsQuery(baseOptions?: Apollo.QueryHookOptions<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>(GetFavouritePostsDocument, options);
      }
export function useGetFavouritePostsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>(GetFavouritePostsDocument, options);
        }
// @ts-ignore
export function useGetFavouritePostsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>): Apollo.UseSuspenseQueryResult<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>;
export function useGetFavouritePostsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>): Apollo.UseSuspenseQueryResult<GetFavouritePostsQuery | undefined, GetFavouritePostsQueryVariables>;
export function useGetFavouritePostsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>(GetFavouritePostsDocument, options);
        }
export type GetFavouritePostsQueryHookResult = ReturnType<typeof useGetFavouritePostsQuery>;
export type GetFavouritePostsLazyQueryHookResult = ReturnType<typeof useGetFavouritePostsLazyQuery>;
export type GetFavouritePostsSuspenseQueryHookResult = ReturnType<typeof useGetFavouritePostsSuspenseQuery>;
export type GetFavouritePostsQueryResult = Apollo.QueryResult<GetFavouritePostsQuery, GetFavouritePostsQueryVariables>;
export const GetMyPostsDocument = gql`
    query GetMyPosts($afterCursor: String, $limit: Int = 10) {
  myPosts(input: {afterCursor: $afterCursor, limit: $limit}) {
    data {
      id
      title
      description
      mediaUrl
      likesCount
      isLiked
      authorId
      author {
        id
        email
        firstName
        lastName
        middleName
        avatarUrl
        birthDate
        country
        gender
        phone
        createdAt
        updatedAt
        deletedAt
      }
      createdAt
      updatedAt
      deletedAt
    }
    pageInfo {
      afterCursor
      count
      perPage
    }
  }
}
    `;

/**
 * __useGetMyPostsQuery__
 *
 * To run a query within a React component, call `useGetMyPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetMyPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetMyPostsQuery({
 *   variables: {
 *      afterCursor: // value for 'afterCursor'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useGetMyPostsQuery(baseOptions?: Apollo.QueryHookOptions<GetMyPostsQuery, GetMyPostsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetMyPostsQuery, GetMyPostsQueryVariables>(GetMyPostsDocument, options);
      }
export function useGetMyPostsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetMyPostsQuery, GetMyPostsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetMyPostsQuery, GetMyPostsQueryVariables>(GetMyPostsDocument, options);
        }
// @ts-ignore
export function useGetMyPostsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetMyPostsQuery, GetMyPostsQueryVariables>): Apollo.UseSuspenseQueryResult<GetMyPostsQuery, GetMyPostsQueryVariables>;
export function useGetMyPostsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyPostsQuery, GetMyPostsQueryVariables>): Apollo.UseSuspenseQueryResult<GetMyPostsQuery | undefined, GetMyPostsQueryVariables>;
export function useGetMyPostsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetMyPostsQuery, GetMyPostsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetMyPostsQuery, GetMyPostsQueryVariables>(GetMyPostsDocument, options);
        }
export type GetMyPostsQueryHookResult = ReturnType<typeof useGetMyPostsQuery>;
export type GetMyPostsLazyQueryHookResult = ReturnType<typeof useGetMyPostsLazyQuery>;
export type GetMyPostsSuspenseQueryHookResult = ReturnType<typeof useGetMyPostsSuspenseQuery>;
export type GetMyPostsQueryResult = Apollo.QueryResult<GetMyPostsQuery, GetMyPostsQueryVariables>;
export const GetPostDocument = gql`
    query GetPost($id: String!) {
  post(input: {id: $id}) {
    id
    title
    description
    mediaUrl
    likesCount
    isLiked
    authorId
    author {
      id
      email
      firstName
      lastName
      middleName
      avatarUrl
      birthDate
      country
      gender
      phone
      createdAt
      updatedAt
      deletedAt
    }
    createdAt
    updatedAt
    deletedAt
  }
}
    `;

/**
 * __useGetPostQuery__
 *
 * To run a query within a React component, call `useGetPostQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPostQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPostQuery({
 *   variables: {
 *      id: // value for 'id'
 *   },
 * });
 */
export function useGetPostQuery(baseOptions: Apollo.QueryHookOptions<GetPostQuery, GetPostQueryVariables> & ({ variables: GetPostQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetPostQuery, GetPostQueryVariables>(GetPostDocument, options);
      }
export function useGetPostLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetPostQuery, GetPostQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetPostQuery, GetPostQueryVariables>(GetPostDocument, options);
        }
// @ts-ignore
export function useGetPostSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetPostQuery, GetPostQueryVariables>): Apollo.UseSuspenseQueryResult<GetPostQuery, GetPostQueryVariables>;
export function useGetPostSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetPostQuery, GetPostQueryVariables>): Apollo.UseSuspenseQueryResult<GetPostQuery | undefined, GetPostQueryVariables>;
export function useGetPostSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetPostQuery, GetPostQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetPostQuery, GetPostQueryVariables>(GetPostDocument, options);
        }
export type GetPostQueryHookResult = ReturnType<typeof useGetPostQuery>;
export type GetPostLazyQueryHookResult = ReturnType<typeof useGetPostLazyQuery>;
export type GetPostSuspenseQueryHookResult = ReturnType<typeof useGetPostSuspenseQuery>;
export type GetPostQueryResult = Apollo.QueryResult<GetPostQuery, GetPostQueryVariables>;
export const GetPostsDocument = gql`
    query GetPosts($type: PostFilterType!, $limit: Int, $afterCursor: String) {
  posts(input: {type: $type, limit: $limit, afterCursor: $afterCursor}) {
    data {
      id
      title
      description
      mediaUrl
      likesCount
      isLiked
      authorId
      author {
        id
        email
        firstName
        lastName
        middleName
        avatarUrl
        birthDate
        country
        gender
        phone
        createdAt
        updatedAt
        deletedAt
      }
      createdAt
      updatedAt
      deletedAt
    }
    pageInfo {
      afterCursor
      count
      perPage
    }
  }
}
    `;

/**
 * __useGetPostsQuery__
 *
 * To run a query within a React component, call `useGetPostsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetPostsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetPostsQuery({
 *   variables: {
 *      type: // value for 'type'
 *      limit: // value for 'limit'
 *      afterCursor: // value for 'afterCursor'
 *   },
 * });
 */
export function useGetPostsQuery(baseOptions: Apollo.QueryHookOptions<GetPostsQuery, GetPostsQueryVariables> & ({ variables: GetPostsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetPostsQuery, GetPostsQueryVariables>(GetPostsDocument, options);
      }
export function useGetPostsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetPostsQuery, GetPostsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetPostsQuery, GetPostsQueryVariables>(GetPostsDocument, options);
        }
// @ts-ignore
export function useGetPostsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetPostsQuery, GetPostsQueryVariables>): Apollo.UseSuspenseQueryResult<GetPostsQuery, GetPostsQueryVariables>;
export function useGetPostsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetPostsQuery, GetPostsQueryVariables>): Apollo.UseSuspenseQueryResult<GetPostsQuery | undefined, GetPostsQueryVariables>;
export function useGetPostsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetPostsQuery, GetPostsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetPostsQuery, GetPostsQueryVariables>(GetPostsDocument, options);
        }
export type GetPostsQueryHookResult = ReturnType<typeof useGetPostsQuery>;
export type GetPostsLazyQueryHookResult = ReturnType<typeof useGetPostsLazyQuery>;
export type GetPostsSuspenseQueryHookResult = ReturnType<typeof useGetPostsSuspenseQuery>;
export type GetPostsQueryResult = Apollo.QueryResult<GetPostsQuery, GetPostsQueryVariables>;