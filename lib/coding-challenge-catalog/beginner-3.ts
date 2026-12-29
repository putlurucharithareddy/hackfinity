import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const BEGINNER_CHALLENGES_3: CodingChallenge[] = [
  {
    id: 'check-even-or-odd',
    title: 'Check Even or Odd',
    topic: 'Conditionals',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Decide whether an integer is even or odd.',
    description:
      'Given a single integer, determine whether it is even or odd. An integer is even when it is divisible by 2 with no remainder, including 0 and negative numbers. Print Even or Odd.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print Even if n is even, otherwise print Odd. Match the capitalisation exactly.',
    constraints: ['-1,000,000,000 <= n <= 1,000,000,000'],
    examples: [
      {
        input: '4',
        output: 'Even',
        explanation: '4 divided by 2 leaves no remainder, so 4 is even.',
      },
      {
        input: '7',
        output: 'Odd',
        explanation: '7 divided by 2 leaves a remainder of 1, so 7 is odd.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function isEven(n) {
  // TODO: return true when n is even
  return false
}

const result = isEven(n)
console.log(result ? 'Even' : 'Odd')
`,
      python: String.raw`import sys


def is_even(n):
    # TODO: return True when n is even
    return False


def main():
    n = int(sys.stdin.read().strip())
    result = is_even(n)
    print("Even" if result else "Odd")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isEven(long long n) {
    // TODO: return true when n is even
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    bool result = isEven(n);
    cout << (result ? "Even" : "Odd") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean isEven(long n) {
        // TODO: return true when n is even
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        boolean result = isEven(n);
        System.out.println(result ? "Even" : "Odd");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4\n', expectedOutput: 'Even', hidden: false },
      { id: 'sample-2', input: '7\n', expectedOutput: 'Odd', hidden: false }
    ],
  },
  {
    id: 'second-largest-element',
    title: 'Second Largest Element',
    topic: 'Arrays',
    topicGroup: 'Arrays',
    difficulty: 'Beginner',
    summary: 'Find the second largest distinct value in an array.',
    description:
      'Given an array of integers, find the second largest distinct value. If the array has fewer than two distinct values, print NONE. Duplicate values count only once, so [10, 10, 5, 2] has second largest value 5.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'Print the second largest distinct value, or NONE when fewer than two distinct values exist. Use uppercase letters for NONE.',
    constraints: ['1 <= n <= 100,000', '-1,000,000,000 <= numbers[i] <= 1,000,000,000'],
    examples: [
      {
        input: '5\n3 1 4 1 5',
        output: '4',
        explanation: 'The distinct values are 5, 4, 3, and 1, so the second largest is 4.',
      },
      {
        input: '4\n10 10 5 2',
        output: '5',
        explanation: '10 appears twice but counts once; 5 is the next largest distinct value.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function secondLargest(values) {
  // TODO: return the second largest distinct value, or null when there is none
  return null
}

const result = secondLargest(numbers)
console.log(result === null ? 'NONE' : result)
`,
      python: String.raw`import sys


def second_largest(values):
    # TODO: return the second largest distinct value, or None when there is none
    return None


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = second_largest(nums)
    print("NONE" if result is None else result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long secondLargest(const vector<long long>& values) {
    // TODO: return the second largest distinct value, or LLONG_MIN when there is none
    return LLONG_MIN;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    long long result = secondLargest(numbers);
    if (result == LLONG_MIN) {
        cout << "NONE\n";
    } else {
        cout << result << '\n';
    }
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static Long secondLargest(long[] values) {
        // TODO: return the second largest distinct value, or null when there is none
        return null;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        Long result = secondLargest(numbers);
        System.out.println(result == null ? "NONE" : result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5\n3 1 4 1 5\n', expectedOutput: '4', hidden: false },
      { id: 'sample-2', input: '4\n10 10 5 2\n', expectedOutput: '5', hidden: false }
    ],
  },
  {
    id: 'count-even-and-odd-numbers',
    title: 'Count Even and Odd Numbers',
    topic: 'Arrays',
    topicGroup: 'Arrays',
    difficulty: 'Beginner',
    summary: 'Count how many values in an array are even and how many are odd.',
    description:
      'Given an array of integers, count how many values are even and how many are odd. Zero is even, and negative numbers follow the same rule as positive ones: -4 is even while -3 is odd.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'Print two integers separated by a single space: the even count first, then the odd count.',
    constraints: ['1 <= n <= 100,000', '-1,000,000,000 <= numbers[i] <= 1,000,000,000'],
    examples: [
      {
        input: '5\n1 2 3 4 5',
        output: '2 3',
        explanation: '2 and 4 are even while 1, 3, and 5 are odd.',
      },
      {
        input: '4\n-2 0 7 9',
        output: '2 2',
        explanation: '-2 and 0 are even while 7 and 9 are odd.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function countEvenOdd(values) {
  // TODO: return an array with [evenCount, oddCount]
  return []
}

const result = countEvenOdd(numbers)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def count_even_odd(values):
    # TODO: return an array with [evenCount, oddCount]
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = count_even_odd(nums)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> countEvenOdd(const vector<long long>& values) {
    // TODO: return an array with [evenCount, oddCount]
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    vector<long long> result = countEvenOdd(numbers);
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
    static long[] countEvenOdd(long[] values) {
        // TODO: return an array with [evenCount, oddCount]
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long[] result = countEvenOdd(numbers);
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
      { id: 'sample-1', input: '5\n1 2 3 4 5\n', expectedOutput: '2 3', hidden: false },
      { id: 'sample-2', input: '4\n-2 0 7 9\n', expectedOutput: '2 2', hidden: false }
    ],
  },
  {
    id: 'armstrong-number',
    title: 'Armstrong Number Check',
    topic: 'Math',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Check whether a number equals the sum of its digits raised to the digit count.',
    description:
      'An Armstrong number equals the sum of its own digits when each digit is raised to the power of the number of digits. For example, 153 has three digits and 1^3 + 5^3 + 3^3 = 153, so it is an Armstrong number. Single-digit numbers, including 0, are all Armstrong numbers.',
    inputFormat: 'A single non-negative integer n.',
    outputFormat: 'Print true if n is an Armstrong number, otherwise print false. Use lowercase letters.',
    constraints: ['0 <= n <= 1,000,000,000'],
    examples: [
      {
        input: '153',
        output: 'true',
        explanation: '153 has three digits and 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.',
      },
      {
        input: '123',
        output: 'false',
        explanation: '123 has three digits and 1^3 + 2^3 + 3^3 = 36, which is not 123.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function isArmstrong(n) {
  // TODO: return true when n is an Armstrong number
  return false
}

const result = isArmstrong(n)
console.log(result ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_armstrong(n):
    # TODO: return True when n is an Armstrong number
    return False


def main():
    n = int(sys.stdin.read().strip())
    result = is_armstrong(n)
    print("true" if result else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isArmstrong(long long n) {
    // TODO: return true when n is an Armstrong number
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    bool result = isArmstrong(n);
    cout << (result ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean isArmstrong(long n) {
        // TODO: return true when n is an Armstrong number
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        boolean result = isArmstrong(n);
        System.out.println(result ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '153\n', expectedOutput: 'true', hidden: false },
      { id: 'sample-2', input: '123\n', expectedOutput: 'false', hidden: false }
    ],
  },
  {
    id: 'gcd-of-two-numbers',
    title: 'GCD of Two Numbers',
    topic: 'Math',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Compute the greatest common divisor of two non-negative integers.',
    description:
      'Given two non-negative integers a and b, compute their greatest common divisor: the largest positive integer that divides both numbers without a remainder. For any positive a, gcd(a, 0) = a, and gcd(0, 0) is not tested.',
    inputFormat: 'A single line with two space-separated integers a and b.',
    outputFormat: 'Print the greatest common divisor of a and b.',
    constraints: ['0 <= a, b <= 1,000,000,000', 'a and b are not both zero.'],
    examples: [
      {
        input: '12 18',
        output: '6',
        explanation: 'The divisors shared by 12 and 18 are 1, 2, 3, and 6, and 6 is the largest.',
      },
      {
        input: '8 12',
        output: '4',
        explanation: '8 and 12 are both divisible by 1, 2, and 4, and 4 is the largest.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const [a, b] = input.split(/\s+/).map(Number)

function gcd(a, b) {
  // TODO: return the greatest common divisor of a and b
  return 0
}

const result = gcd(a, b)
console.log(result)
`,
      python: String.raw`import sys


def gcd(a, b):
    # TODO: return the greatest common divisor of a and b
    return 0


def main():
    a, b = map(int, sys.stdin.read().split())
    result = gcd(a, b)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long gcd(long long a, long long b) {
    // TODO: return the greatest common divisor of a and b
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long a, b;
    cin >> a >> b;

    long long result = gcd(a, b);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long gcd(long a, long b) {
        // TODO: return the greatest common divisor of a and b
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        long a = Long.parseLong(tokens.nextToken());
        long b = Long.parseLong(tokens.nextToken());

        long result = gcd(a, b);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '12 18\n', expectedOutput: '6', hidden: false },
      { id: 'sample-2', input: '8 12\n', expectedOutput: '4', hidden: false }
    ],
  },
  {
    id: 'lcm-of-two-numbers',
    title: 'LCM of Two Numbers',
    topic: 'Math',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Compute the least common multiple of two positive integers.',
    description:
      'Given two positive integers a and b, compute their least common multiple: the smallest positive integer that is a multiple of both a and b. The answer can be much larger than either input, so use a 64-bit integer where needed.',
    inputFormat: 'A single line with two space-separated positive integers a and b.',
    outputFormat: 'Print the least common multiple of a and b.',
    constraints: ['1 <= a, b <= 100,000', 'The answer may be larger than a 32-bit integer.'],
    examples: [
      {
        input: '4 6',
        output: '12',
        explanation: 'The multiples of 4 are 4, 8, 12, 16, and the multiples of 6 are 6, 12, 18; the smallest shared multiple is 12.',
      },
      {
        input: '21 6',
        output: '42',
        explanation: '42 is the smallest number divisible by both 21 and 6.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const [a, b] = input.split(/\s+/).map(Number)

function lcm(a, b) {
  // TODO: return the least common multiple of a and b
  return 0
}

const result = lcm(a, b)
console.log(result)
`,
      python: String.raw`import sys


def lcm(a, b):
    # TODO: return the least common multiple of a and b
    return 0


def main():
    a, b = map(int, sys.stdin.read().split())
    result = lcm(a, b)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long lcm(long long a, long long b) {
    // TODO: return the least common multiple of a and b
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long a, b;
    cin >> a >> b;

    long long result = lcm(a, b);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long lcm(long a, long b) {
        // TODO: return the least common multiple of a and b
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        long a = Long.parseLong(tokens.nextToken());
        long b = Long.parseLong(tokens.nextToken());

        long result = lcm(a, b);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4 6\n', expectedOutput: '12', hidden: false },
      { id: 'sample-2', input: '21 6\n', expectedOutput: '42', hidden: false }
    ],
  },
  {
    id: 'prime-number-check',
    title: 'Prime Number Check',
    topic: 'Math',
    topicGroup: 'Math',
    difficulty: 'Beginner',
    summary: 'Determine whether an integer is prime.',
    description:
      'A prime number is a whole number greater than 1 whose only positive divisors are 1 and itself. Given an integer n, decide whether n is prime. Numbers below 2 are not prime.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print true if n is prime, otherwise print false. Use lowercase letters.',
    constraints: ['1 <= n <= 1,000,000,000'],
    examples: [
      {
        input: '7',
        output: 'true',
        explanation: '7 is divisible only by 1 and 7.',
      },
      {
        input: '9',
        output: 'false',
        explanation: '9 is divisible by 3, so it has a divisor other than 1 and itself.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function isPrime(n) {
  // TODO: return true when n is prime
  return false
}

const result = isPrime(n)
console.log(result ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_prime(n):
    # TODO: return True when n is prime
    return False


def main():
    n = int(sys.stdin.read().strip())
    result = is_prime(n)
    print("true" if result else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    // TODO: return true when n is prime
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    bool result = isPrime(n);
    cout << (result ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean isPrime(long n) {
        // TODO: return true when n is prime
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        boolean result = isPrime(n);
        System.out.println(result ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '7\n', expectedOutput: 'true', hidden: false },
      { id: 'sample-2', input: '9\n', expectedOutput: 'false', hidden: false }
    ],
  },
  {
    id: 'count-words-in-a-sentence',
    title: 'Count Words in a Sentence',
    topic: 'Strings',
    topicGroup: 'Strings',
    difficulty: 'Beginner',
    summary: 'Count how many words appear in a sentence.',
    description:
      'Count how many words appear in a sentence. Words are separated by one or more spaces, and leading or trailing spaces should be ignored. Each word contains only letters and digits.',
    inputFormat: 'A single line containing the sentence. The line contains at least one word.',
    outputFormat: 'Print the number of words in the sentence.',
    constraints: ['1 <= length <= 10,000', 'Words contain only letters and digits and are separated by spaces.'],
    examples: [
      {
        input: 'Hello world',
        output: '2',
        explanation: 'The sentence contains two words: "Hello" and "world".',
      },
      {
        input: 'Practice makes progress',
        output: '3',
        explanation: 'There are three words separated by single spaces.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const text = input

function countWords(text) {
  // TODO: return the number of words in text
  return 0
}

const result = countWords(text)
console.log(result)
`,
      python: String.raw`import sys


def count_words(text):
    # TODO: return the number of words in text
    return 0


def main():
    text = sys.stdin.read().strip()
    result = count_words(text)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long countWords(const string& text) {
    // TODO: return the number of words in text
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string text;
    getline(cin, text);

    long long result = countWords(text);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long countWords(String text) {
        // TODO: return the number of words in text
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String text = reader.readLine();
        if (text == null) text = "";
        text = text.trim();

        long result = countWords(text);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'Hello world\n', expectedOutput: '2', hidden: false },
      { id: 'sample-2', input: 'Practice makes progress\n', expectedOutput: '3', hidden: false }
    ],
  },
  {
    id: 'check-array-is-sorted',
    title: 'Check Array Is Sorted',
    topic: 'Arrays',
    topicGroup: 'Arrays',
    difficulty: 'Beginner',
    summary: 'Decide whether an array is sorted in non-decreasing order.',
    description:
      'Given an array of integers, decide whether it is sorted in non-decreasing order. An array is non-decreasing when every element is greater than or equal to the element before it, so equal neighbours are allowed.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'Print true if the array is sorted in non-decreasing order, otherwise print false. Use lowercase letters.',
    constraints: ['1 <= n <= 100,000', '-1,000,000,000 <= numbers[i] <= 1,000,000,000'],
    examples: [
      {
        input: '5\n1 2 2 4 7',
        output: 'true',
        explanation: 'Each value is at least as large as the previous one; the repeated 2 is allowed.',
      },
      {
        input: '4\n3 1 2 4',
        output: 'false',
        explanation: '3 comes before 1, which breaks the non-decreasing order.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function isSorted(values) {
  // TODO: return true when nums is sorted in non-decreasing order
  return false
}

const result = isSorted(numbers)
console.log(result ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_sorted(values):
    # TODO: return True when nums is sorted in non-decreasing order
    return False


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = is_sorted(nums)
    print("true" if result else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isSorted(const vector<long long>& values) {
    // TODO: return true when nums is sorted in non-decreasing order
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    bool result = isSorted(numbers);
    cout << (result ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean isSorted(long[] values) {
        // TODO: return true when nums is sorted in non-decreasing order
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        boolean result = isSorted(numbers);
        System.out.println(result ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5\n1 2 2 4 7\n', expectedOutput: 'true', hidden: false },
      { id: 'sample-2', input: '4\n3 1 2 4\n', expectedOutput: 'false', hidden: false }
    ],
  },
  {
    id: 'sum-of-matrix-diagonals',
    title: 'Sum of Matrix Diagonals',
    topic: 'Matrix',
    topicGroup: 'Matrix',
    difficulty: 'Beginner',
    summary: 'Add up both diagonals of a square matrix, counting the center once.',
    description:
      'Given a square matrix of size n x n, compute the sum of both diagonals: the main diagonal from top-left to bottom-right and the anti-diagonal from top-right to bottom-left. When n is odd, the center cell belongs to both diagonals and must be counted only once.',
    inputFormat: 'Line 1: n, the size of the matrix. Next n lines: n space-separated integers each.',
    outputFormat: 'Print a single integer: the sum of all cells that lie on either diagonal, counting the center once.',
    constraints: ['1 <= n <= 500', '-1,000 <= matrix[i][j] <= 1,000'],
    examples: [
      {
        input: '3\n1 2 3\n4 5 6\n7 8 9',
        output: '25',
        explanation: 'The main diagonal adds 1 + 5 + 9 and the anti-diagonal adds 3 + 5 + 7; the center 5 is counted once, giving 25.',
      },
      {
        input: '2\n1 2\n3 4',
        output: '10',
        explanation: 'Both diagonals together cover all four cells: 1 + 4 + 2 + 3 = 10.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const grid = lines.slice(1, n + 1).map((row) => row.split(/\s+/).map(Number))

function diagonalSum(grid) {
  // TODO: return the sum of both diagonals without double-counting the center
  return 0
}

const result = diagonalSum(grid)
console.log(result)
`,
      python: String.raw`import sys


def diagonal_sum(grid):
    # TODO: return the sum of both diagonals without double-counting the center
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    grid = [list(map(int, lines[1 + i].split())) for i in range(n)]
    result = diagonal_sum(grid)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long diagonalSum(const vector<vector<long long>>& grid) {
    // TODO: return the sum of both diagonals without double-counting the center
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<vector<long long>> grid(n, vector<long long>(n));
    for (int i = 0; i < n; i += 1) {
        for (int j = 0; j < n; j += 1) cin >> grid[i][j];
    }

    long long result = diagonalSum(grid);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long diagonalSum(long[][] grid) {
        // TODO: return the sum of both diagonals without double-counting the center
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[][] grid = new long[n][n];
        for (int i = 0; i < n; i += 1) {
            StringTokenizer tokens = new StringTokenizer(reader.readLine());
            for (int j = 0; j < n; j += 1) grid[i][j] = Long.parseLong(tokens.nextToken());
        }

        long result = diagonalSum(grid);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '3\n1 2 3\n4 5 6\n7 8 9\n', expectedOutput: '25', hidden: false },
      { id: 'sample-2', input: '2\n1 2\n3 4\n', expectedOutput: '10', hidden: false }
    ],
  },
]
