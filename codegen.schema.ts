import type { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  schema: 'https://internship-social-media.purrweb.net/graphql',
  documents: 'components/**/*.graphql', // 👈 твои .graphql файлы лежат в components
  generates: {
    'components/shared/api/graphql/generated.ts': {
      // 👈 путь к выходному файлу
      plugins: [
        'typescript',
        'typescript-operations',
        'typescript-react-apollo',
      ],
    },
  },
}

export default config
