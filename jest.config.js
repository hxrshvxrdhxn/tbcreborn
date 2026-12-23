const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^marked$': '<rootDir>/node_modules/marked/lib/marked.umd.js',
  },
  modulePathIgnorePatterns: ['<rootDir>/.next/'],
  testPathIgnorePatterns: ['<rootDir>/.next/', '<rootDir>/e2e/'],
  transformIgnorePatterns: ['/node_modules/(?!(@exodus)/)'],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
// These packages ship as ES modules only (htmlparser2 12 and its DOM helpers,
// pulled in by sanitize-html 2.19), so Jest must compile them to CommonJS.
// next/jest puts its own '/node_modules/' ignore pattern first, which would
// skip them, so the list is replaced after next/jest has built the config.
const esmOnly = [
  '@exodus', 'htmlparser2', 'domhandler', 'domutils', 'dom-serializer',
  'domelementtype', 'entities', 'css-select', 'css-what', 'nth-check', 'boolbase',
]

module.exports = async () => {
  const config = await createJestConfig(customJestConfig)()
  config.transformIgnorePatterns = [
    `/node_modules/(?!(${esmOnly.join('|')})/)`,
    '^.+\\.module\\.(css|sass|scss)$',
  ]
  return config
}
