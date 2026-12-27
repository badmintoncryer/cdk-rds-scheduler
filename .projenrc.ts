import { awscdk, github, javascript } from 'projen';
const project = new awscdk.AwsCdkConstructLibrary({
  majorVersion: 1,
  author: 'Kazuho CryerShinozuka',
  authorAddress: 'malaysia.cryer@gmail.com',
  cdkVersion: '2.144.0',
  description: 'Automatic Start and Stop Scheduler for AWS RDS',
  defaultReleaseBranch: 'main',
  packageManager: javascript.NodePackageManager.YARN_CLASSIC,
  githubOptions: {
    pullRequestLintOptions: {
      trigger: github.PullRequestLintTrigger.PULL_REQUEST,
    },
  },
  workflowNodeVersion: '26',
  keywords: ['aws', 'cdk', 'RDS', 'aws-cdk', 'EventBridge'],
  jsiiVersion: '~6.0.0',
  name: 'cdk-rds-scheduler',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/badmintoncryer/cdk-rds-scheduler.git',
  eslintOptions: {
    dirs: [],
    ignorePatterns: ['example/**/*', 'test/assets/**/*', 'test/*.snapshot/**/*', '*.d.ts'],
  },
  gitignore: ['*.js', '*.d.ts', '!test/.*.snapshot/**/*', '.tmp'],
  tsconfigDev: {
    compilerOptions: {},
    exclude: ['example', 'test/.*.snapshot'],
  },
  devDeps: ['@aws-cdk/integ-runner@2.144.0-alpha.0', '@aws-cdk/integ-tests-alpha@2.144.0-alpha.0'],
  packageName: 'cdk-rds-scheduler', /* The "name" in package.json. */
  npmTrustedPublishing: true,
  publishToPypi: {
    distName: 'rds-scheduler',
    module: 'rds_scheduler',
    trustedPublishing: true,
  },
});

project.projectBuild.testTask.exec('yarn tsc -p test/tsconfig.json --noEmit false --outDir . && yarn integ-runner');

project.synth();