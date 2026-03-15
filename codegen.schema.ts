import type { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  schema: 'https://internship-social-media.purrweb.net/graphql',
  documents: 'components/**/*.graphql',
  generates: {
    'components/shared/api/graphql/generated.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
    },
  },
}

export default config
