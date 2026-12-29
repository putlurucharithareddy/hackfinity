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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const text = input

function countVowels(text) {
  // TODO: return the number of vowels in the text
  return 0
}

const result = countVowels(text)
console.log(result)
`,
      python: String.raw`import sys


def count_vowels(text):
    # TODO: return the number of vowels in the text
    return 0


def main():
    text = sys.stdin.read().strip()
    result = count_vowels(text)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long countVowels(const string& text) {
    // TODO: return the number of vowels in the text
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string text;
    getline(cin, text);

    long long result = countVowels(text);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long countVowels(String text) {
        // TODO: return the number of vowels in the text
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String text = reader.readLine();
        if (text == null) text = "";
        text = text.trim();

        long result = countVowels(text);
        System.out.println(result);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function factorial(n) {
  // TODO: return n! as a 64-bit integer
  return 1n
}

const result = factorial(n)
console.log(result.toString())
`,
      python: String.raw`import sys


def factorial(n):
    # TODO: return n! as a 64-bit integer
    return 1


def main():
    n = int(sys.stdin.read().strip())
    result = factorial(n)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long factorial(long long n) {
    // TODO: return n! as a 64-bit integer
    return 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    long long result = factorial(n);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long factorial(long n) {
        // TODO: return n! as a 64-bit integer
        return 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        long result = factorial(n);
        System.out.println(result);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function fibonacci(n) {
  // TODO: return the n-th Fibonacci number
  return 0
}

const result = fibonacci(n)
console.log(result)
`,
      python: String.raw`import sys


def fibonacci(n):
    # TODO: return the n-th Fibonacci number
    return 0


def main():
    n = int(sys.stdin.read().strip())
    result = fibonacci(n)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long fibonacci(long long n) {
    // TODO: return the n-th Fibonacci number
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    long long result = fibonacci(n);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long fibonacci(long n) {
        // TODO: return the n-th Fibonacci number
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        long result = fibonacci(n);
        System.out.println(result);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function digitSum(n) {
  // TODO: return the sum of the digits
  return 0
}

const result = digitSum(n)
console.log(result)
`,
      python: String.raw`import sys


def digit_sum(n):
    # TODO: return the sum of the digits
    return 0


def main():
    n = int(sys.stdin.read().strip())
    result = digit_sum(n)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long digitSum(long long n) {
    // TODO: return the sum of the digits
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    long long result = digitSum(n);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long digitSum(long n) {
        // TODO: return the sum of the digits
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        long result = digitSum(n);
        System.out.println(result);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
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
    nums = list(map(int, lines[1].split()))
    result = unique_values(nums)
    print(len(result))
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> uniqueValues(const vector<long long>& values) {
    // TODO: return the unique values in sorted order
    return values;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    vector<long long> result = uniqueValues(numbers);
    cout << result.size() << '\n';
    for (size_t i = 0; i < result.size(); i += 1) {
        if (i > 0) cout << ' ';
        cout << result[i];
    }
    cout << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long[] uniqueValues(long[] values) {
        // TODO: return the unique values in sorted order
        return values;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long[] result = uniqueValues(numbers);
        System.out.println(result.length);
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < result.length; i += 1) {
            if (i > 0) line.append(' ');
            line.append(result[i]);
        }
        System.out.println(line);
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
