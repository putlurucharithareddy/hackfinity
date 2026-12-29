export type CodingLanguageKey = 'javascript' | 'python' | 'cpp' | 'java'

export type CodingLanguage = {
  key: CodingLanguageKey
  label: string
  judge0Id: number
}

export const CODING_LANGUAGES: CodingLanguage[] = [
  { key: 'javascript', label: 'JavaScript', judge0Id: 63 },
  { key: 'python', label: 'Python 3', judge0Id: 71 },
  { key: 'cpp', label: 'C++', judge0Id: 54 },
  { key: 'java', label: 'Java', judge0Id: 62 },
]

export type CodingDifficulty = 'Beginner' | 'Intermediate' | 'Advanced'

export const CODING_DIFFICULTIES: CodingDifficulty[] = ['Beginner', 'Intermediate', 'Advanced']

export const CODING_TOPIC_GROUPS = [
  'Arrays',
  'Strings',
  'Math',
  'Matrix',
  'Two Pointers',
  'Stacks',
  'Binary Search',
  'Sliding Window',
  'Heaps',
  'Sorting',
  'Bit Manipulation',
  'Dynamic Programming',
  'Graphs',
  'Backtracking',
] as const

export type CodingTopicGroup = (typeof CODING_TOPIC_GROUPS)[number]

export const VISIBLE_TESTS_PER_CHALLENGE = 2
export const HIDDEN_TESTS_PER_CHALLENGE = 4

export type CodingTestCase = {
  id: string
  input: string
  expectedOutput: string
  hidden: boolean
}

export type CodingExample = {
  input: string
  output: string
  explanation: string
}

export type CodingChallenge = {
  id: string
  title: string
  topic: string
  topicGroup: CodingTopicGroup
  difficulty: CodingDifficulty
  summary: string
  description: string
  inputFormat: string
  outputFormat: string
  constraints: string[]
  examples: CodingExample[]
  starterCode: Record<CodingLanguageKey, string>
  tests: CodingTestCase[]
}

export type CodingChallengeSummary = {
  id: string
  number: number
  title: string
  topic: string
  topicGroup: CodingTopicGroup
  difficulty: CodingDifficulty
  summary: string
}

export type CodeRunTestStatus = 'passed' | 'failed' | 'timeout' | 'runtime_error' | 'compile_error' | 'error'

export type CodeRunTestResult = {
  id: string
  label: string
  hidden: boolean
  status: CodeRunTestStatus
  runtimeMs: number | null
  input: string | null
  expectedOutput: string | null
  actualOutput: string | null
  message: string | null
}

export type CodeRunProvider = 'judge0' | 'piston' | 'wandbox'

export type CodeRunResponse = {
  verdict: 'accepted' | 'failed' | 'error'
  summary: { passed: number; total: number } | null
  tests: CodeRunTestResult[]
  compileOutput: string | null
  error: string | null
  provider?: CodeRunProvider
}
