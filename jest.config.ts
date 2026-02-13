import type { Config } from 'jest';

const config: Config = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/',
    '<rootDir>/out-tsc/',
  ],
  transformIgnorePatterns: ['node_modules/(?!.*\\.mjs$|@angular)'],
  coverageDirectory: '<rootDir>/coverage',
  coverageThreshold: {
    global: {
      statements: 70,
      branches: 50,
      functions: 70,
      lines: 70,
    },
  },
  collectCoverageFrom: [
    'src/app/**/*.ts',
    '!src/app/**/*.module.ts',
    '!src/app/**/*.routes.ts',
    '!src/app/**/index.ts',
    '!src/main.ts',
    '!src/app/**/*.model.ts',
    '!src/app/**/*.config.ts',
    '!src/app/core/strategies/**',
    '!src/app/core/services/error-handler.service.ts',
    '!src/app/app.config*.ts',
  ],
};

export default config;
