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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)
const target = Number(lines[2])

function twoSum(values, target) {
  // TODO: return two 0-based indices in ascending order
  return []
}

const result = twoSum(numbers, target)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def two_sum(values, target):
    # TODO: return two 0-based indices in ascending order
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    target = int(lines[2])
    result = two_sum(nums, target)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> twoSum(const vector<long long>& values, long long target) {
    // TODO: return two 0-based indices in ascending order
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;
    long long target;
    cin >> target;

    vector<long long> result = twoSum(numbers, target);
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
    static long[] twoSum(long[] values, long target) {
        // TODO: return two 0-based indices in ascending order
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());
        long target = Long.parseLong(reader.readLine().trim());

        long[] result = twoSum(numbers, target);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const value = input

function reverse(value) {
  // TODO: return the reversed string
  return value
}

const result = reverse(value)
console.log(result)
`,
      python: String.raw`import sys


def reverse(value):
    # TODO: return the reversed string
    return value


def main():
    value = sys.stdin.read().strip()
    result = reverse(value)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

string reverse(const string& value) {
    // TODO: return the reversed string
    return value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string value;
    cin >> value;

    string result = reverse(value);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static String reverse(String value) {
        // TODO: return the reversed string
        return value;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String value = reader.readLine();
        if (value == null) value = "";
        value = value.trim();

        String result = reverse(value);
        System.out.println(result);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function isPalindrome(n) {
  // TODO: return true when the number is a palindrome
  return false
}

const result = isPalindrome(n)
console.log(result ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_palindrome(n):
    # TODO: return True when the number is a palindrome
    return False


def main():
    n = int(sys.stdin.read().strip())
    result = is_palindrome(n)
    print("true" if result else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(long long n) {
    // TODO: return true when the number is a palindrome
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    bool result = isPalindrome(n);
    cout << (result ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean isPalindrome(long n) {
        // TODO: return true when the number is a palindrome
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        boolean result = isPalindrome(n);
        System.out.println(result ? "true" : "false");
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function fizzbuzz(n) {
  // TODO: return "FizzBuzz", "Fizz", "Buzz", or the number as a string for each value from 1 to n
  return []
}

const result = fizzbuzz(n)
console.log(result.join('\n'))
`,
      python: String.raw`import sys


def fizzbuzz(n):
    # TODO: return "FizzBuzz", "Fizz", "Buzz", or the number as a string for each value from 1 to n
    return []


def main():
    n = int(sys.stdin.read().strip())
    result = fizzbuzz(n)
    print("\n".join(result))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<string> fizzbuzz(long long n) {
    // TODO: return "FizzBuzz", "Fizz", "Buzz", or the number as a string for each value from 1 to n
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    vector<string> result = fizzbuzz(n);
    for (size_t i = 0; i < result.size(); i += 1) {
        if (i > 0) cout << '\n';
        cout << result[i];
    }
    cout << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static List<String> fizzbuzz(long n) {
        // TODO: return "FizzBuzz", "Fizz", "Buzz", or the number as a string for each value from 1 to n
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        List<String> result = fizzbuzz(n);
        System.out.println(String.join("\n", result));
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function largest(values) {
  // TODO: return the largest value
  return 0
}

const result = largest(numbers)
console.log(result)
`,
      python: String.raw`import sys


def largest(values):
    # TODO: return the largest value
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = largest(nums)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long largest(const vector<long long>& values) {
    // TODO: return the largest value
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    long long result = largest(numbers);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long largest(long[] values) {
        // TODO: return the largest value
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long result = largest(numbers);
        System.out.println(result);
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
