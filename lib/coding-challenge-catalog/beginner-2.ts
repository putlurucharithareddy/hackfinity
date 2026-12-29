import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const BEGINNER_CHALLENGES_2: CodingChallenge[] = [
  {
    id: 'count-vowels',
    title: 'Count Vowels',
    topic: 'Strings',
    topicGroup: 'Strings',
    difficulty: 'Beginner',
    summary: 'Count how many vowels appear in a line of text.',
    description:
      'Given a line of text, count how many characters are vowels: a, e, i, o, and u. Treat uppercase and lowercase vowels the same, and ignore spaces, digits, and punctuation.',
    inputFormat: 'A single line of text containing letters, spaces, and punctuation.',
    outputFormat: 'A single integer: the number of vowels in the line.',
    constraints: [
      '1 <= length <= 100,000',
      'Only the letters a, e, i, o, and u count as vowels, in either case.',
    ],
    examples: [
      {
        input: 'Hello World',
        output: '3',
        explanation: '"Hello World" has three vowels: e, o, and o.',
      },
      {
        input: 'The quick brown fox jumps over the lazy dog',
        output: '11',
        explanation: 'This sentence contains 11 vowels in total.',
      },
    ],
    starterCode: {
      javascript: String.raw`const line = require('node:fs').readFileSync(0, 'utf8').split(/\r?\n/)[0]

function countVowels(text) {
  // TODO: return the number of vowels in the text
  return 0
}

console.log(countVowels(line))
`,
      python: String.raw`import sys


def count_vowels(text):
    # TODO: return the number of vowels in the text
    return 0


def main():
    line = sys.stdin.readline().rstrip("\n")
    print(count_vowels(line))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string line;
    getline(cin, line);
    if (!line.empty() && line.back() == '\r') line.pop_back();

    // TODO: count the vowels and print the total
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static int countVowels(String text) {
        // TODO: return the number of vowels in the text
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String line = reader.readLine();
        if (line == null) line = "";
        System.out.println(countVowels(line));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'Hello World\n', expectedOutput: '3', hidden: false },
      {
        id: 'sample-2',
        input: 'The quick brown fox jumps over the lazy dog\n',
        expectedOutput: '11',
        hidden: false,
      }
    ],
  },
  {
    id: 'factorial-of-n',
    title: 'Factorial of N',
    topic: 'Math and recursion',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Compute n factorial for values up to 20.',
    description:
      'Given an integer n, return n! (the product of every integer from 1 through n). By definition, 0! equals 1. The result fits in a signed 64-bit integer, so JavaScript solutions should use BigInt to keep every digit exact.',
    inputFormat: 'A single integer n.',
    outputFormat: 'A single integer: n factorial.',
    constraints: [
      '0 <= n <= 20',
      'The result fits in a signed 64-bit integer.',
      'In JavaScript, use BigInt to avoid precision loss above 2^53.',
    ],
    examples: [
      {
        input: '5',
        output: '120',
        explanation: '5! = 5 × 4 × 3 × 2 × 1 = 120.',
      },
      {
        input: '0',
        output: '1',
        explanation: 'The empty product, 0!, is defined as 1.',
      },
    ],
    starterCode: {
      javascript: String.raw`const n = Number(require('node:fs').readFileSync(0, 'utf8').trim())

function factorial(value) {
  // TODO: return value! as a BigInt
  return 1n
}

console.log(factorial(n).toString())
`,
      python: String.raw`import sys


def factorial(value):
    # TODO: return value!
    return 1


def main():
    n = int(sys.stdin.read().strip())
    print(factorial(n))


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

    // TODO: compute n! using a 64-bit integer and print the result
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static long factorial(int value) {
        // TODO: return value!
        return 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        System.out.println(factorial(n));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5\n', expectedOutput: '120', hidden: false },
      { id: 'sample-2', input: '0\n', expectedOutput: '1', hidden: false }
    ],
  },
  {
    id: 'fibonacci-number',
    title: 'Fibonacci Number',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Beginner',
    summary: 'Return the n-th number in the Fibonacci sequence.',
    description:
      'The Fibonacci sequence starts with F(0) = 0 and F(1) = 1. Every later term is the sum of the two before it: F(n) = F(n-1) + F(n-2). Given n, return F(n).',
    inputFormat: 'A single integer n.',
    outputFormat: 'A single integer: the n-th Fibonacci number.',
    constraints: ['0 <= n <= 50', 'F(0) = 0 and F(1) = 1.', 'The result fits in a signed 64-bit integer.'],
    examples: [
      {
        input: '10',
        output: '55',
        explanation: 'The sequence runs 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, so F(10) = 55.',
      },
      {
        input: '1',
        output: '1',
        explanation: 'By definition, F(1) is 1.',
      },
    ],
    starterCode: {
      javascript: String.raw`const n = Number(require('node:fs').readFileSync(0, 'utf8').trim())

function fibonacci(value) {
  // TODO: return the n-th Fibonacci number
  return 0
}

console.log(fibonacci(n))
`,
      python: String.raw`import sys


def fibonacci(value):
    # TODO: return the n-th Fibonacci number
    return 0


def main():
    n = int(sys.stdin.read().strip())
    print(fibonacci(n))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long fibonacci(int value) {
    // TODO: return the n-th Fibonacci number
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    cout << fibonacci(n) << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static long fibonacci(int value) {
        // TODO: return the n-th Fibonacci number
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        System.out.println(fibonacci(n));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '10\n', expectedOutput: '55', hidden: false },
      { id: 'sample-2', input: '1\n', expectedOutput: '1', hidden: false }
    ],
  },
  {
    id: 'sum-of-digits',
    title: 'Sum of Digits',
    topic: 'Math and loops',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Add up every decimal digit of a non-negative integer.',
    description:
      'Given a non-negative integer n, return the sum of its decimal digits. The number 0 has digit sum 0.',
    inputFormat: 'A single non-negative integer n.',
    outputFormat: 'A single integer: the sum of the digits of n.',
    constraints: ['0 <= n <= 2,000,000,000'],
    examples: [
      {
        input: '12345',
        output: '15',
        explanation: '1 + 2 + 3 + 4 + 5 = 15.',
      },
      {
        input: '0',
        output: '0',
        explanation: 'The only digit of 0 is 0, so the sum is 0.',
      },
    ],
    starterCode: {
      javascript: String.raw`const n = Number(require('node:fs').readFileSync(0, 'utf8').trim())

function digitSum(number) {
  // TODO: return the sum of the digits
  return 0
}

console.log(digitSum(n))
`,
      python: String.raw`import sys


def digit_sum(number):
    # TODO: return the sum of the digits
    return 0


def main():
    n = int(sys.stdin.read().strip())
    print(digit_sum(n))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    // TODO: compute the sum of the digits of n and print it
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static int digitSum(long number) {
        // TODO: return the sum of the digits
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());
        System.out.println(digitSum(n));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '12345\n', expectedOutput: '15', hidden: false },
      { id: 'sample-2', input: '0\n', expectedOutput: '0', hidden: false }
    ],
  },
  {
    id: 'remove-duplicates-from-sorted-array',
    title: 'Remove Duplicates from Sorted Array',
    topic: 'Two pointers',
    topicGroup: 'Arrays',
    difficulty: 'Beginner',
    summary: 'Print the unique values from a sorted array without changing their order.',
    description:
      'Given a sorted array of integers, remove duplicates so each value appears once. Print the number of unique values on the first line and the unique values separated by spaces on the second line.',
    inputFormat:
      'Line 1: n, the number of integers. Line 2: n space-separated integers in non-decreasing order.',
    outputFormat:
      'Line 1: k, the number of unique values. Line 2: the k unique values separated by single spaces.',
    constraints: [
      '1 <= n <= 100,000',
      '-1,000,000,000 <= numbers[i] <= 1,000,000,000',
      'The array is already sorted in non-decreasing order.',
    ],
    examples: [
      {
        input: '6\n1 1 2 3 3 4',
        output: '4\n1 2 3 4',
        explanation: 'The repeated 1s and 3s collapse, leaving four unique values.',
      },
      {
        input: '5\n1 2 3 4 5',
        output: '5\n1 2 3 4 5',
        explanation: 'Every value is already unique.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function uniqueValues(values) {
  // TODO: return the unique values in sorted order
  return values
}

const result = uniqueValues(numbers)
console.log(result.length)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def unique_values(values):
    # TODO: return the unique values in sorted order
    return values


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    values = list(map(int, lines[1].split()))
    result = unique_values(values)
    print(len(result))
    print(*result)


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

    // TODO: print the number of unique values, then the unique values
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

        // TODO: print the number of unique values, then the unique values
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '6\n1 1 2 3 3 4\n', expectedOutput: '4\n1 2 3 4', hidden: false },
      { id: 'sample-2', input: '5\n1 2 3 4 5\n', expectedOutput: '5\n1 2 3 4 5', hidden: false }
    ],
  },
]
