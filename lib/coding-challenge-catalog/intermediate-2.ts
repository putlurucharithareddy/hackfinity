import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const INTERMEDIATE_CHALLENGES_2: CodingChallenge[] = [
  {
    id: 'first-non-repeating-character',
    title: 'First Non-Repeating Character',
    topic: 'Hash maps and strings',
    topicGroup: 'Strings',
    difficulty: 'Intermediate',
    summary: 'Find the first character in a string that appears only once.',
    description:
      'Given a lowercase string, find the first character that occurs exactly once. Return the 0-based index of that character, or -1 if every character repeats.',
    inputFormat: 'A single non-empty lowercase string.',
    outputFormat: 'The 0-based index of the first non-repeating character, or -1 if none exists.',
    constraints: ['1 <= length <= 50,000', 'The string contains only lowercase English letters.'],
    examples: [
      {
        input: 'leetcode',
        output: '0',
        explanation: '"l" appears once and is the first unique character, at index 0.',
      },
      {
        input: 'loveleetcode',
        output: '2',
        explanation: '"v" is the first character that appears only once, at index 2.',
      },
    ],
    starterCode: {
      javascript: String.raw`const value = require('node:fs').readFileSync(0, 'utf8').trim()

function firstUnique(text) {
  // TODO: return the index of the first non-repeating character, or -1
  return -1
}

console.log(firstUnique(value))
`,
      python: String.raw`import sys


def first_unique(text):
    # TODO: return the index of the first non-repeating character, or -1
    return -1


def main():
    value = sys.stdin.read().strip()
    print(first_unique(value))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string value;
    cin >> value;

    // TODO: print the index of the first non-repeating character, or -1
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static int firstUnique(String value) {
        // TODO: return the index of the first non-repeating character, or -1
        return -1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String value = reader.readLine().trim();
        System.out.println(firstUnique(value));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'leetcode\n', expectedOutput: '0', hidden: false },
      { id: 'sample-2', input: 'loveleetcode\n', expectedOutput: '2', hidden: false }
    ],
  },
  {
    id: 'majority-element',
    title: 'Majority Element',
    topic: 'Arrays and hashing',
    topicGroup: 'Arrays',
    difficulty: 'Intermediate',
    summary: 'Find the value that appears more than half the time.',
    description:
      'Given an array of n integers, return the majority element: the value that appears more than n / 2 times. You may assume that a majority element always exists.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'A single integer: the majority element.',
    constraints: [
      '1 <= n <= 100,000',
      '-1,000,000,000 <= numbers[i] <= 1,000,000,000',
      'A majority element always exists in every test case.',
    ],
    examples: [
      {
        input: '3\n3 2 3',
        output: '3',
        explanation: '3 occurs twice out of three elements, which is more than half.',
      },
      {
        input: '7\n2 2 1 1 1 2 2',
        output: '2',
        explanation: '2 occurs four times out of seven elements.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function majority(values) {
  // TODO: return the majority element
  return values[0]
}

console.log(majority(numbers))
`,
      python: String.raw`import sys


def majority(values):
    # TODO: return the majority element
    return values[0]


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    values = list(map(int, lines[1].split()))
    print(majority(values))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> values(n);
    for (long long &value : values) cin >> value;

    // TODO: print the majority element
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        long[] values = new long[n];
        for (int i = 0; i < n; i++) values[i] = Long.parseLong(tokens.nextToken());

        // TODO: print the majority element
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '3\n3 2 3\n', expectedOutput: '3', hidden: false },
      { id: 'sample-2', input: '7\n2 2 1 1 1 2 2\n', expectedOutput: '2', hidden: false }
    ],
  },
  {
    id: 'rotate-array-by-k-steps',
    title: 'Rotate Array by K Steps',
    topic: 'Arrays',
    topicGroup: 'Arrays',
    difficulty: 'Intermediate',
    summary: 'Rotate an array to the right by k positions.',
    description:
      'Given an array of n integers and a non-negative integer k, rotate the array to the right by k steps. Values that move past the end wrap around to the front. Print the rotated array on a single line.',
    inputFormat: 'Line 1: n and k separated by a space. Line 2: n space-separated integers.',
    outputFormat: 'The rotated array as n space-separated integers on a single line.',
    constraints: [
      '1 <= n <= 100,000',
      '0 <= k <= 1,000,000,000',
      '-1,000,000,000 <= numbers[i] <= 1,000,000,000',
      'Rotating by k steps is the same as rotating by k % n steps.',
    ],
    examples: [
      {
        input: '5 2\n1 2 3 4 5',
        output: '4 5 1 2 3',
        explanation: 'Rotating right by 2 moves 4 and 5 to the front.',
      },
      {
        input: '3 1\n-10 20 30',
        output: '30 -10 20',
        explanation: 'The last value, 30, wraps around to the first position.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const [n, k] = lines[0].split(/\s+/).map(Number)
const numbers = lines[1].split(/\s+/).map(Number)

function rotate(values, steps) {
  // TODO: return the array rotated to the right by steps positions
  return values
}

console.log(rotate(numbers, k).join(' '))
`,
      python: String.raw`import sys


def rotate(values, steps):
    # TODO: return the array rotated to the right by steps positions
    return values


def main():
    lines = sys.stdin.read().strip().splitlines()
    n, k = map(int, lines[0].split())
    values = list(map(int, lines[1].split()))
    print(*rotate(values, k))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long k;
    cin >> n >> k;
    vector<long long> values(n);
    for (long long &value : values) cin >> value;

    // TODO: rotate the array to the right by k positions and print it
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer header = new StringTokenizer(reader.readLine());
        int n = Integer.parseInt(header.nextToken());
        long k = Long.parseLong(header.nextToken());
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        long[] values = new long[n];
        for (int i = 0; i < n; i++) values[i] = Long.parseLong(tokens.nextToken());

        // TODO: rotate the array to the right by k positions and print it
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5 2\n1 2 3 4 5\n', expectedOutput: '4 5 1 2 3', hidden: false },
      { id: 'sample-2', input: '3 1\n-10 20 30\n', expectedOutput: '30 -10 20', hidden: false }
    ],
  },
  {
    id: 'longest-common-prefix',
    title: 'Longest Common Prefix',
    topic: 'Strings',
    topicGroup: 'Strings',
    difficulty: 'Intermediate',
    summary: 'Find the longest prefix shared by every string in a list.',
    description:
      'Given a list of strings, find the longest common prefix shared by all of them. If the strings share no common starting characters, print NONE.',
    inputFormat: 'Line 1: n, the number of strings. Lines 2 through n + 1: one lowercase string per line.',
    outputFormat: 'The longest common prefix, or NONE if the strings have no prefix in common.',
    constraints: [
      '1 <= n <= 1,000',
      '1 <= length of each string <= 200',
      'All strings contain only lowercase English letters.',
    ],
    examples: [
      {
        input: '3\nflower\nflow\nflight',
        output: 'fl',
        explanation: 'All three strings begin with "fl" before they diverge.',
      },
      {
        input: '3\ndog\nracecar\ncar',
        output: 'NONE',
        explanation: 'The first characters differ, so no prefix is shared.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const words = lines.slice(1, n + 1)

function longestPrefix(values) {
  // TODO: return the longest common prefix, or 'NONE' when there is none
  return 'NONE'
}

console.log(longestPrefix(words))
`,
      python: String.raw`import sys


def longest_prefix(values):
    # TODO: return the longest common prefix, or "NONE" when there is none
    return "NONE"


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    words = lines[1 : n + 1]
    print(longest_prefix(words))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<string> words(n);
    for (string &word : words) cin >> word;

    // TODO: print the longest common prefix, or NONE when there is none
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = reader.readLine().trim();

        // TODO: print the longest common prefix, or NONE when there is none
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '3\nflower\nflow\nflight\n', expectedOutput: 'fl', hidden: false },
      { id: 'sample-2', input: '3\ndog\nracecar\ncar\n', expectedOutput: 'NONE', hidden: false }
    ],
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    topic: 'Stacks and strings',
    topicGroup: 'Stacks',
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
      javascript: String.raw`const value = require('node:fs').readFileSync(0, 'utf8').replace(/\r?\n$/, '')

function isValid(input) {
  // TODO: return true or false
  return false
}

console.log(isValid(value) ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_valid(value):
    # TODO: return True or False
    return False


def main():
    value = sys.stdin.read().strip()
    print("true" if is_valid(value) else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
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
    if (!value.empty() && value.back() == '\r') value.pop_back();
    cout << (isValid(value) ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;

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
      { id: 'sample-2', input: '(]\n', expectedOutput: 'false', hidden: false }
    ],
  },
]
