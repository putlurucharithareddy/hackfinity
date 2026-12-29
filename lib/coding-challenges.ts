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
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  summary: string
  description: string
  inputFormat: string
  outputFormat: string
  constraints: string[]
  examples: CodingExample[]
  starterCode: Record<CodingLanguageKey, string>
  tests: CodingTestCase[]
}

export const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    topic: 'Arrays and hashing',
    difficulty: 'Beginner',
    summary: 'Return the indices of two numbers that add up to a target.',
    description:
      'Given an array of integers and a target value, find two different positions whose values add up to the target. Every test has exactly one valid answer, so you do not need to handle multiple solutions. Return the smaller index first.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers. Line 3: the target integer.',
    outputFormat: 'Two 0-based indices separated by a single space, with the smaller index printed first.',
    constraints: ['2 <= n <= 100,000', '-1,000,000,000 <= numbers[i], target <= 1,000,000,000', 'Exactly one valid pair exists for each test.'],
    examples: [
      {
        input: '4\n2 7 11 15\n9',
        output: '0 1',
        explanation: 'numbers[0] + numbers[1] = 2 + 7 = 9.',
      },
      {
        input: '3\n3 2 4\n6',
        output: '1 2',
        explanation: 'numbers[1] + numbers[2] = 2 + 4 = 6.',
      },
    ],
    starterCode: {
      javascript: `const input = require('node:fs').readFileSync(0, 'utf8').trim().split(/\\r?\\n/)
const n = Number(input[0])
const numbers = input[1].trim().split(/\\s+/).map(Number)
const target = Number(input[2])

function twoSum(nums, goal) {
  // TODO: return two 0-based indices in ascending order
  return []
}

console.log(twoSum(numbers, target).join(' '))
`,
      python: `import sys


def two_sum(nums, target):
    # TODO: return two 0-based indices in ascending order
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    target = int(lines[2])
    print(*two_sum(nums, target))


if __name__ == "__main__":
    main()
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> nums(n);
    for (long long &value : nums) cin >> value;
    long long target;
    cin >> target;

    // TODO: print the two 0-based indices in ascending order
    return 0;
}
`,
      java: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = Long.parseLong(tokens.nextToken());
        long target = Long.parseLong(reader.readLine().trim());

        // TODO: print the two 0-based indices in ascending order
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4\n2 7 11 15\n9\n', expectedOutput: '0 1', hidden: false },
      { id: 'sample-2', input: '3\n3 2 4\n6\n', expectedOutput: '1 2', hidden: false },
      { id: 'hidden-1', input: '2\n3 3\n6\n', expectedOutput: '0 1', hidden: true },
      { id: 'hidden-2', input: '5\n-1 -2 -3 -4 -5\n-8\n', expectedOutput: '2 4', hidden: true },
      { id: 'hidden-3', input: '4\n0 4 3 0\n0\n', expectedOutput: '0 3', hidden: true },
      { id: 'hidden-4', input: '4\n1 5 9 12\n14\n', expectedOutput: '1 2', hidden: true },
    ],
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    topic: 'Stacks and strings',
    difficulty: 'Intermediate',
    summary: 'Decide whether every bracket closes in the correct order.',
    description:
      'Given a string containing only the characters (), [], and {}, determine whether it is well formed. Every opening bracket must close with the same type, and brackets must close in the reverse order they were opened.',
    inputFormat: 'A single line containing the bracket string. The string may be empty.',
    outputFormat: 'Print true if the string is valid, otherwise print false. Use lowercase letters.',
    constraints: ['0 <= length <= 20,000', 'The string contains only (, ), [, ], {, and }.'],
    examples: [
      {
        input: '()[]{}',
        output: 'true',
        explanation: 'Each pair closes immediately, so the full string is valid.',
      },
      {
        input: '(]',
        output: 'false',
        explanation: 'The opening parenthesis cannot close with a square bracket.',
      },
    ],
    starterCode: {
      javascript: `const input = require('node:fs').readFileSync(0, 'utf8').replace(/\\r?\\n$/, '')

function isValid(value) {
  // TODO: return true or false
  return false
}

console.log(isValid(input) ? 'true' : 'false')
`,
      python: `import sys


def is_valid(value):
    # TODO: return True or False
    return False


def main():
    value = sys.stdin.read().strip()
    print("true" if is_valid(value) else "false")


if __name__ == "__main__":
    main()
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isValid(const string &value) {
    // TODO: return true or false
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string value;
    getline(cin, value);
    if (!value.empty() && value.back() == '\\r') value.pop_back();
    cout << (isValid(value) ? "true" : "false") << '\\n';
    return 0;
}
`,
      java: `import java.io.*;

public class Main {
    static boolean isValid(String value) {
        // TODO: return true or false
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String value = reader.readLine();
        if (value == null) value = "";
        System.out.println(isValid(value) ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '()[]{}\n', expectedOutput: 'true', hidden: false },
      { id: 'sample-2', input: '(]\n', expectedOutput: 'false', hidden: false },
      { id: 'hidden-1', input: '()\n', expectedOutput: 'true', hidden: true },
      { id: 'hidden-2', input: '([)]\n', expectedOutput: 'false', hidden: true },
      { id: 'hidden-3', input: '{[]}\n', expectedOutput: 'true', hidden: true },
      { id: 'hidden-4', input: '(((\n', expectedOutput: 'false', hidden: true },
    ],
  },
  {
    id: 'longest-substring',
    title: 'Longest Unique Substring',
    topic: 'Sliding windows',
    difficulty: 'Advanced',
    summary: 'Find the longest substring with no repeated character.',
    description:
      'Given a string of lowercase English letters, return the length of its longest contiguous substring that contains no character more than once. A substring must be contiguous; a subsequence is not allowed.',
    inputFormat: 'A single line containing a non-empty lowercase string.',
    outputFormat: 'A single integer: the maximum length of a substring without repeating characters.',
    constraints: ['1 <= length <= 200,000', 'The string contains only lowercase English letters.'],
    examples: [
      {
        input: 'abcabcbb',
        output: '3',
        explanation: 'The longest unique substrings are "abc", "bca", and "cab", each of length 3.',
      },
      {
        input: 'pwwkew',
        output: '3',
        explanation: '"wke" has no repeats. "pwke" is a subsequence and does not count.',
      },
    ],
    starterCode: {
      javascript: `const input = require('node:fs').readFileSync(0, 'utf8').trim()

function longestUnique(value) {
  // TODO: return the length of the longest substring without repeating characters
  return 0
}

console.log(longestUnique(input))
`,
      python: `import sys


def longest_unique(value):
    # TODO: return the length of the longest substring without repeating characters
    return 0


def main():
    value = sys.stdin.read().strip()
    print(longest_unique(value))


if __name__ == "__main__":
    main()
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string value;
    cin >> value;

    // TODO: compute and print the longest unique substring length
    return 0;
}
`,
      java: `import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String value = reader.readLine().trim();

        // TODO: compute and print the longest unique substring length
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'abcabcbb\n', expectedOutput: '3', hidden: false },
      { id: 'sample-2', input: 'pwwkew\n', expectedOutput: '3', hidden: false },
      { id: 'hidden-1', input: 'bbbbb\n', expectedOutput: '1', hidden: true },
      { id: 'hidden-2', input: 'dvdf\n', expectedOutput: '3', hidden: true },
      { id: 'hidden-3', input: 'abba\n', expectedOutput: '2', hidden: true },
      { id: 'hidden-4', input: 'tmmzuxt\n', expectedOutput: '5', hidden: true },
    ],
  },
]

export function getCodingChallenge(id: string) {
  return CODING_CHALLENGES.find((challenge) => challenge.id === id)
}

export function getCodingLanguage(judge0Id: number) {
  return CODING_LANGUAGES.find((language) => language.judge0Id === judge0Id)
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
