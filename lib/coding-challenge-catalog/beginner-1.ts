import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const BEGINNER_CHALLENGES_1: CodingChallenge[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    topic: 'Arrays and hashing',
    topicGroup: 'Arrays',
    difficulty: 'Beginner',
    summary: 'Return the indices of two numbers that add up to a target.',
    description:
      'Given an array of integers and a target value, find two different positions whose values add up to the target. Every test has exactly one valid answer, so you do not need to handle multiple solutions. Return the smaller index first.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers. Line 3: the target integer.',
    outputFormat: 'Two 0-based indices separated by a single space, with the smaller index printed first.',
    constraints: [
      '2 <= n <= 100,000',
      '-1,000,000,000 <= numbers[i], target <= 1,000,000,000',
      'Exactly one valid pair exists for each test.',
    ],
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
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)
const target = Number(lines[2])

function twoSum(nums, goal) {
  // TODO: return two 0-based indices in ascending order
  return []
}

console.log(twoSum(numbers, target).join(' '))
`,
      python: String.raw`import sys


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
      cpp: String.raw`#include <bits/stdc++.h>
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
      java: String.raw`import java.io.*;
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
      { id: 'sample-2', input: '3\n3 2 4\n6\n', expectedOutput: '1 2', hidden: false }
    ],
  },
  {
    id: 'reverse-string',
    title: 'Reverse a String',
    topic: 'Strings',
    topicGroup: 'Strings',
    difficulty: 'Beginner',
    summary: 'Return a string with its characters in reverse order.',
    description:
      'Given a single line of text, return a new string with the characters in reverse order. The input contains only letters and digits, so whitespace handling is not tested.',
    inputFormat: 'A single non-empty line containing letters and digits.',
    outputFormat: 'The reversed string on a single line.',
    constraints: ['1 <= length <= 100,000', 'The input contains only letters and digits.'],
    examples: [
      {
        input: 'hello',
        output: 'olleh',
        explanation: 'Reading "hello" from right to left gives "olleh".',
      },
      {
        input: 'HackFinity',
        output: 'ytiniFkcaH',
        explanation: 'Uppercase letters keep their case after reversing.',
      },
    ],
    starterCode: {
      javascript: String.raw`const input = require('node:fs').readFileSync(0, 'utf8').trim()

function reverse(value) {
  // TODO: return the reversed string
  return value
}

console.log(reverse(input))
`,
      python: String.raw`import sys


def reverse(value):
    # TODO: return the reversed string
    return value


def main():
    value = sys.stdin.read().strip()
    print(reverse(value))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

string reverseString(string value) {
    // TODO: return the reversed string
    return value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string value;
    cin >> value;
    cout << reverseString(value) << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static String reverse(String value) {
        // TODO: return the reversed string
        return value;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String value = reader.readLine().trim();
        System.out.println(reverse(value));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'hello\n', expectedOutput: 'olleh', hidden: false },
      { id: 'sample-2', input: 'HackFinity\n', expectedOutput: 'ytiniFkcaH', hidden: false }
    ],
  },
  {
    id: 'palindrome-number',
    title: 'Palindrome Number',
    topic: 'Math',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Decide whether an integer reads the same forward and backward.',
    description:
      'Given an integer, return true when its decimal digits read the same from left to right and right to left. Negative numbers are never palindromes because of the leading minus sign.',
    inputFormat: 'A single integer x.',
    outputFormat: 'Print true if x is a palindrome, otherwise print false. Use lowercase letters.',
    constraints: [
      '-2,147,483,648 <= x <= 2,147,483,647',
      'Negative numbers are never palindromes.',
      '0 is a palindrome.',
    ],
    examples: [
      {
        input: '121',
        output: 'true',
        explanation: '121 reads the same from both ends.',
      },
      {
        input: '-121',
        output: 'false',
        explanation: 'The minus sign breaks the symmetry, so negative numbers are not palindromes.',
      },
    ],
    starterCode: {
      javascript: String.raw`const value = require('node:fs').readFileSync(0, 'utf8').trim()

function isPalindrome(number) {
  // TODO: return true when the number is a palindrome
  return false
}

console.log(isPalindrome(Number(value)) ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_palindrome(number):
    # TODO: return True when the number is a palindrome
    return False


def main():
    number = int(sys.stdin.read().strip())
    print("true" if is_palindrome(number) else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(long long number) {
    // TODO: return true when the number is a palindrome
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long number;
    cin >> number;
    cout << (isPalindrome(number) ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static boolean isPalindrome(long number) {
        // TODO: return true when the number is a palindrome
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long number = Long.parseLong(reader.readLine().trim());
        System.out.println(isPalindrome(number) ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '121\n', expectedOutput: 'true', hidden: false },
      { id: 'sample-2', input: '-121\n', expectedOutput: 'false', hidden: false }
    ],
  },
  {
    id: 'fizzbuzz-sequence',
    title: 'FizzBuzz Sequence',
    topic: 'Loops and conditionals',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Print the classic FizzBuzz sequence from 1 through n.',
    description:
      'For each number from 1 to n, print "FizzBuzz" when it is divisible by both 3 and 5, "Fizz" when divisible by 3, "Buzz" when divisible by 5, and the number itself otherwise. Print each value on its own line.',
    inputFormat: 'A single integer n.',
    outputFormat: 'n lines, one value per line, in order from 1 to n.',
    constraints: ['1 <= n <= 1,000'],
    examples: [
      {
        input: '5',
        output: '1\n2\nFizz\n4\nBuzz',
        explanation: '3 becomes "Fizz" and 5 becomes "Buzz".',
      },
      {
        input: '15',
        output: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
        explanation: '15 is divisible by both 3 and 5, so it prints "FizzBuzz".',
      },
    ],
    starterCode: {
      javascript: String.raw`const n = Number(require('node:fs').readFileSync(0, 'utf8').trim())

const lines = []
for (let value = 1; value <= n; value += 1) {
  // TODO: push "FizzBuzz", "Fizz", "Buzz", or the number as a string
  lines.push(String(value))
}

console.log(lines.join('\n'))
`,
      python: String.raw`import sys


def main():
    n = int(sys.stdin.read().strip())
    lines = []
    for value in range(1, n + 1):
        # TODO: append "FizzBuzz", "Fizz", "Buzz", or the number as a string
        lines.append(str(value))
    print("\n".join(lines))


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
    for (int value = 1; value <= n; value += 1) {
        // TODO: print FizzBuzz, Fizz, Buzz, or the number
        cout << value << '\n';
    }
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        StringBuilder output = new StringBuilder();
        for (int value = 1; value <= n; value += 1) {
            // TODO: append FizzBuzz, Fizz, Buzz, or the number
            output.append(value).append('\n');
        }
        System.out.print(output);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5\n', expectedOutput: '1\n2\nFizz\n4\nBuzz', hidden: false },
      {
        id: 'sample-2',
        input: '15\n',
        expectedOutput: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz',
        hidden: false,
      }
    ],
  },
  {
    id: 'find-maximum-element',
    title: 'Find Maximum Element',
    topic: 'Arrays',
    topicGroup: 'Arrays',
    difficulty: 'Beginner',
    summary: 'Return the largest integer in an array.',
    description:
      'Given n integers, find and return the largest value. All values are signed integers, so the maximum can be negative or zero.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'A single integer: the maximum value in the array.',
    constraints: ['1 <= n <= 100,000', '-2,147,483,648 <= numbers[i] <= 2,147,483,647'],
    examples: [
      {
        input: '5\n3 7 2 9 4',
        output: '9',
        explanation: '9 is the largest of the five values.',
      },
      {
        input: '4\n-5 -2 -9 -1',
        output: '-1',
        explanation: 'The maximum can be negative; -1 is greater than -2, -5, and -9.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function largest(values) {
  // TODO: return the largest value
  return values[0]
}

console.log(largest(numbers))
`,
      python: String.raw`import sys


def largest(values):
    # TODO: return the largest value
    return values[0]


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    values = list(map(int, lines[1].split()))
    print(largest(values))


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

    // TODO: print the largest value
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

        // TODO: print the largest value
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5\n3 7 2 9 4\n', expectedOutput: '9', hidden: false },
      { id: 'sample-2', input: '4\n-5 -2 -9 -1\n', expectedOutput: '-1', hidden: false }
    ],
  },
]
