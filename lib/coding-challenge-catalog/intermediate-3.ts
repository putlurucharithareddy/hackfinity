import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const INTERMEDIATE_CHALLENGES_3: CodingChallenge[] = [
  {
    id: 'missing-number',
    title: 'Missing Number (0 to N)',
    topic: 'Arrays and math',
    topicGroup: 'Arrays',
    difficulty: 'Intermediate',
    summary: 'Find the one missing number in a range from 0 to n.',
    description:
      'Given n distinct integers that are all between 0 and n inclusive, exactly one number from the range 0 to n is missing. Find and return that missing number. A sum formula or a hash set both solve this in linear time.',
    inputFormat: 'Line 1: n, the number of integers given. Line 2: n space-separated distinct integers, each between 0 and n.',
    outputFormat: 'Print the single missing number from the range 0 to n.',
    constraints: [
      '1 <= n <= 100,000',
      'Each number is distinct and lies between 0 and n.',
      'Exactly one number from the range 0 to n is absent.',
    ],
    examples: [
      {
        input: '3\n3 0 1',
        output: '2',
        explanation: 'The range 0..3 contains 0, 1, 2, and 3; only 2 is absent.',
      },
      {
        input: '5\n4 0 2 1 5',
        output: '3',
        explanation: 'The range 0..5 contains 0, 1, 2, 3, 4, and 5; only 3 is absent.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function missingNumber(values) {
  // TODO: return the missing number from the range 0 to n
  return 0
}

const result = missingNumber(numbers)
console.log(result)
`,
      python: String.raw`import sys


def missing_number(values):
    # TODO: return the missing number from the range 0 to n
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = missing_number(nums)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long missingNumber(const vector<long long>& values) {
    // TODO: return the missing number from the range 0 to n
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    long long result = missingNumber(numbers);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long missingNumber(long[] values) {
        // TODO: return the missing number from the range 0 to n
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long result = missingNumber(numbers);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '3\n3 0 1\n', expectedOutput: '2', hidden: false },
      { id: 'sample-2', input: '5\n4 0 2 1 5\n', expectedOutput: '3', hidden: false }
    ],
  },
  {
    id: 'find-duplicate-number',
    title: 'Find Duplicate Number',
    topic: 'Arrays and hashing',
    topicGroup: 'Arrays',
    difficulty: 'Intermediate',
    summary: 'Find the one value that appears twice in an array.',
    description:
      'An array of length n + 1 holds integers from 1 to n inclusive. One value appears twice and every other value appears exactly once. Find the duplicated value. A hash set solves this in linear time, and the answer is unique.',
    inputFormat: 'Line 1: n, where the array has n + 1 integers taken from the range 1 to n. Line 2: n + 1 space-separated integers.',
    outputFormat: 'Print the integer that appears twice.',
    constraints: [
      '1 <= n <= 100,000',
      'Each value is between 1 and n.',
      'One value appears twice and every other value appears once.',
    ],
    examples: [
      {
        input: '4\n1 3 4 2 2',
        output: '2',
        explanation: 'The value 2 appears twice while 1, 3, and 4 each appear once.',
      },
      {
        input: '4\n3 1 3 4 2',
        output: '3',
        explanation: 'The value 3 appears twice while 1, 2, and 4 each appear once.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function findDuplicate(values) {
  // TODO: return the value that appears twice
  return 0
}

const result = findDuplicate(numbers)
console.log(result)
`,
      python: String.raw`import sys


def find_duplicate(values):
    # TODO: return the value that appears twice
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = find_duplicate(nums)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long findDuplicate(const vector<long long>& values) {
    // TODO: return the value that appears twice
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    long long result = findDuplicate(numbers);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long findDuplicate(long[] values) {
        // TODO: return the value that appears twice
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long result = findDuplicate(numbers);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4\n1 3 4 2 2\n', expectedOutput: '2', hidden: false },
      { id: 'sample-2', input: '4\n3 1 3 4 2\n', expectedOutput: '3', hidden: false }
    ],
  },
  {
    id: 'single-number',
    title: 'Single Number (Bitwise XOR)',
    topic: 'Bit manipulation',
    topicGroup: 'Bit Manipulation',
    difficulty: 'Intermediate',
    summary: 'Find the value that appears once when every other value appears twice.',
    description:
      'Given an array of integers, every value appears exactly twice except for one value that appears exactly once. Find that single value. Aim for linear time and constant extra space using bitwise XOR: x ^ x = 0 and x ^ 0 = x, so XOR-ing every element leaves only the value that appears once.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'Print the value that appears exactly once.',
    constraints: [
      '1 <= n <= 100,001',
      'n is odd.',
      '-1,000,000,000 <= numbers[i] <= 1,000,000,000',
      'Every value appears twice except one value that appears once.',
    ],
    examples: [
      {
        input: '3\n2 2 1',
        output: '1',
        explanation: '2 ^ 2 = 0, and 0 ^ 1 = 1, so the single number is 1.',
      },
      {
        input: '5\n4 1 2 1 2',
        output: '4',
        explanation: 'The pairs 1 and 2 cancel out under XOR, leaving 4.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function singleNumber(values) {
  // TODO: return the value that appears exactly once
  return 0
}

const result = singleNumber(numbers)
console.log(result)
`,
      python: String.raw`import sys


def single_number(values):
    # TODO: return the value that appears exactly once
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = single_number(nums)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long singleNumber(const vector<long long>& values) {
    // TODO: return the value that appears exactly once
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    long long result = singleNumber(numbers);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long singleNumber(long[] values) {
        // TODO: return the value that appears exactly once
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long result = singleNumber(numbers);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '3\n2 2 1\n', expectedOutput: '1', hidden: false },
      { id: 'sample-2', input: '5\n4 1 2 1 2\n', expectedOutput: '4', hidden: false }
    ],
  },
  {
    id: 'longest-palindromic-substring',
    title: 'Longest Palindromic Substring',
    topic: 'Strings and two pointers',
    topicGroup: 'Strings',
    difficulty: 'Intermediate',
    summary: 'Find the longest contiguous substring that reads the same both ways.',
    description:
      'Given a string s, find its longest palindromic substring. A palindrome reads the same forwards and backwards, and a substring must be contiguous. If two palindromic substrings share the maximum length, return the one that starts at the smallest index. Expanding around each center solves this in O(n^2) time.',
    inputFormat: 'A single line containing a non-empty string of lowercase English letters.',
    outputFormat: 'Print the longest palindromic substring. When several substrings tie for the maximum length, print the one that appears first.',
    constraints: ['1 <= length <= 1,000', 'The string contains only lowercase English letters.'],
    examples: [
      {
        input: 'babad',
        output: 'bab',
        explanation: '"bab" and "aba" both have length 3; "bab" starts earlier, so it is returned.',
      },
      {
        input: 'cbbd',
        output: 'bb',
        explanation: 'The longest palindromic substring is "bb", which has length 2.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const value = input

function longestPalindrome(value) {
  // TODO: return the longest palindromic substring
  return value
}

const result = longestPalindrome(value)
console.log(result)
`,
      python: String.raw`import sys


def longest_palindrome(value):
    # TODO: return the longest palindromic substring
    return value


def main():
    value = sys.stdin.read().strip()
    result = longest_palindrome(value)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

string longestPalindrome(const string& value) {
    // TODO: return the longest palindromic substring
    return value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string value;
    cin >> value;

    string result = longestPalindrome(value);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static String longestPalindrome(String value) {
        // TODO: return the longest palindromic substring
        return value;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String value = reader.readLine();
        if (value == null) value = "";
        value = value.trim();

        String result = longestPalindrome(value);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'babad\n', expectedOutput: 'bab', hidden: false },
      { id: 'sample-2', input: 'cbbd\n', expectedOutput: 'bb', hidden: false }
    ],
  },
  {
    id: 'minimum-subarray-sum-k',
    title: 'Minimum Subarray Sum at Least K',
    topic: 'Sliding windows',
    topicGroup: 'Sliding Window',
    difficulty: 'Intermediate',
    summary: 'Find the shortest contiguous subarray whose sum reaches a target.',
    description:
      'Given an array of positive integers and a target k, find the length of the shortest contiguous subarray whose sum is greater than or equal to k. If no such subarray exists, print -1. Because every number is positive, a sliding window finds the answer in linear time.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated positive integers. Line 3: the target integer k.',
    outputFormat: 'Print the length of the shortest subarray with sum at least k, or -1 if no such subarray exists.',
    constraints: ['1 <= n <= 100,000', '1 <= numbers[i] <= 10,000', '1 <= k <= 1,000,000,000'],
    examples: [
      {
        input: '6\n2 3 1 2 4 3\n7',
        output: '2',
        explanation: 'The subarray [4, 3] has sum 7 and length 2, and no shorter subarray reaches 7.',
      },
      {
        input: '3\n1 4 4\n4',
        output: '1',
        explanation: 'The single element 4 is already large enough, giving length 1.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)
const target = Number(lines[2])

function minSubarrayLength(values, target) {
  // TODO: return the shortest subarray length with sum at least k, or -1
  return 0
}

const result = minSubarrayLength(numbers, target)
console.log(result)
`,
      python: String.raw`import sys


def min_subarray_length(values, target):
    # TODO: return the shortest subarray length with sum at least k, or -1
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    target = int(lines[2])
    result = min_subarray_length(nums, target)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long minSubarrayLength(const vector<long long>& values, long long target) {
    // TODO: return the shortest subarray length with sum at least k, or -1
    return 0;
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

    long long result = minSubarrayLength(numbers, target);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long minSubarrayLength(long[] values, long target) {
        // TODO: return the shortest subarray length with sum at least k, or -1
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());
        long target = Long.parseLong(reader.readLine().trim());

        long result = minSubarrayLength(numbers, target);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '6\n2 3 1 2 4 3\n7\n', expectedOutput: '2', hidden: false },
      { id: 'sample-2', input: '3\n1 4 4\n4\n', expectedOutput: '1', hidden: false }
    ],
  },
  {
    id: 'next-greater-element',
    title: 'Next Greater Element',
    topic: 'Stacks',
    topicGroup: 'Stacks',
    difficulty: 'Intermediate',
    summary: 'For every value, find the first larger value to its right.',
    description:
      'For every element in an array, find the first element to its right that is strictly greater. If no greater element exists to the right, the answer for that position is -1. Values equal to the current element are not greater. A monotonic stack solves this in linear time.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'Print n space-separated integers: for each position, the next greater element to the right, or -1 when there is none.',
    constraints: ['1 <= n <= 100,000', '-1,000,000,000 <= numbers[i] <= 1,000,000,000'],
    examples: [
      {
        input: '4\n4 5 2 25',
        output: '5 25 25 -1',
        explanation: 'For 4 the next greater value is 5, for 5 it is 25, for 2 it is 25, and 25 has nothing greater to its right.',
      },
      {
        input: '5\n13 7 6 12 10',
        output: '-1 12 12 -1 -1',
        explanation: '7 and 6 are both followed by 12, while 13, 12, and 10 have no greater value to their right.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function nextGreater(values) {
  // TODO: return an array with the next greater element for every position
  return []
}

const result = nextGreater(numbers)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def next_greater(values):
    # TODO: return an array with the next greater element for every position
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = next_greater(nums)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> nextGreater(const vector<long long>& values) {
    // TODO: return an array with the next greater element for every position
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    vector<long long> result = nextGreater(numbers);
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
    static long[] nextGreater(long[] values) {
        // TODO: return an array with the next greater element for every position
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long[] result = nextGreater(numbers);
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
      { id: 'sample-1', input: '4\n4 5 2 25\n', expectedOutput: '5 25 25 -1', hidden: false },
      { id: 'sample-2', input: '5\n13 7 6 12 10\n', expectedOutput: '-1 12 12 -1 -1', hidden: false }
    ],
  },
  {
    id: 'valid-sudoku',
    title: 'Valid Sudoku Check',
    topic: 'Matrix and hashing',
    topicGroup: 'Matrix',
    difficulty: 'Intermediate',
    summary: 'Check whether the filled cells of a Sudoku board break any rule.',
    description:
      'You are given a partially filled 9 x 9 Sudoku board. Determine whether the filled cells already break any rule: each row, each column, and each of the nine 3 x 3 boxes may contain the digits 1-9 at most once. Empty cells are marked with a dot and are ignored. You do not need to check whether the puzzle can be solved.',
    inputFormat: 'Nine lines, each containing exactly 9 characters. Digits 1-9 are filled cells and a dot (.) is an empty cell.',
    outputFormat: 'Print true if the filled cells are valid, otherwise print false. Use lowercase letters.',
    constraints: [
      'The board contains exactly 9 rows and 9 columns.',
      'Each character is a digit from 1 to 9 or a dot (.).',
    ],
    examples: [
      {
        input: '53..7....\n6..195...\n.98....6.\n8...6...3\n4..8.3..1\n7...2...6\n.6....28.\n...419..5\n....8..79',
        output: 'true',
        explanation: 'Every row, column, and 3 x 3 box contains filled digits without repeats.',
      },
      {
        input: '53..7....\n6..195...\n.98....6.\n8...6...3\n4..8.3..1\n7...2...6\n.6....28.\n...419..5\n8...8..79',
        output: 'false',
        explanation: 'The bottom row contains the digit 8 twice, so the board is invalid.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const board = input.map((row) => row.trim())

function isValidSudoku(board) {
  // TODO: return true when no row, column, or 3 x 3 box repeats a digit
  return false
}

const result = isValidSudoku(board)
console.log(result ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_valid_sudoku(board):
    # TODO: return True when no row, column, or 3 x 3 box repeats a digit
    return False


def main():
    board = [line.strip() for line in sys.stdin.read().strip().splitlines()]
    result = is_valid_sudoku(board)
    print("true" if result else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isValidSudoku(const vector<string>& board) {
    // TODO: return true when no row, column, or 3 x 3 box repeats a digit
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<string> board(9);
    for (string &row : board) cin >> row;

    bool result = isValidSudoku(board);
    cout << (result ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean isValidSudoku(String[] board) {
        // TODO: return true when no row, column, or 3 x 3 box repeats a digit
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String[] board = new String[9];
        for (int i = 0; i < 9; i += 1) board[i] = reader.readLine().trim();

        boolean result = isValidSudoku(board);
        System.out.println(result ? "true" : "false");
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '53..7....\n6..195...\n.98....6.\n8...6...3\n4..8.3..1\n7...2...6\n.6....28.\n...419..5\n....8..79\n',
        expectedOutput: 'true',
        hidden: false,
      },
      {
        id: 'sample-2',
        input: '53..7....\n6..195...\n.98....6.\n8...6...3\n4..8.3..1\n7...2...6\n.6....28.\n...419..5\n8...8..79\n',
        expectedOutput: 'false',
        hidden: false,
      }
    ],
  },
  {
    id: 'spiral-matrix',
    title: 'Spiral Order Matrix Traversal',
    topic: 'Matrix',
    topicGroup: 'Matrix',
    difficulty: 'Intermediate',
    summary: 'List every matrix element in clockwise spiral order.',
    description:
      'Given a matrix with r rows and c columns, print all of its elements in clockwise spiral order starting from the top-left corner. The traversal moves right across the top row, down the right column, left across the bottom row, up the left column, and then continues inward along the same pattern.',
    inputFormat: 'Line 1: two space-separated integers r and c, the number of rows and columns. Next r lines: c space-separated integers each.',
    outputFormat: 'Print all r x c elements in clockwise spiral order on a single line, separated by single spaces.',
    constraints: ['1 <= r, c <= 100', '-10,000 <= matrix[i][j] <= 10,000'],
    examples: [
      {
        input: '3 3\n1 2 3\n4 5 6\n7 8 9',
        output: '1 2 3 6 9 8 7 4 5',
        explanation: 'The outer ring is 1, 2, 3, 6, 9, 8, 7, 4, and the center 5 comes last.',
      },
      {
        input: '3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12',
        output: '1 2 3 4 8 12 11 10 9 5 6 7',
        explanation: 'The traversal walks the outer ring and finishes with the inner row 6, 7.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const [rowCount, colCount] = lines[0].split(/\s+/).map(Number)
const grid = lines.slice(1, rowCount + 1).map((row) => row.split(/\s+/).map(Number))

function spiralOrder(grid) {
  // TODO: return every element of grid in clockwise spiral order
  return []
}

const result = spiralOrder(grid)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def spiral_order(grid):
    # TODO: return every element of grid in clockwise spiral order
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    row_count, col_count = map(int, lines[0].split())
    grid = [list(map(int, lines[1 + i].split())) for i in range(row_count)]
    result = spiral_order(grid)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> spiralOrder(const vector<vector<long long>>& grid) {
    // TODO: return every element of grid in clockwise spiral order
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rowCount, colCount;
    cin >> rowCount >> colCount;
    vector<vector<long long>> grid(rowCount, vector<long long>(colCount));
    for (int i = 0; i < rowCount; i += 1) {
        for (int j = 0; j < colCount; j += 1) cin >> grid[i][j];
    }

    vector<long long> result = spiralOrder(grid);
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
    static long[] spiralOrder(long[][] grid) {
        // TODO: return every element of grid in clockwise spiral order
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer header = new StringTokenizer(reader.readLine());
        int rowCount = Integer.parseInt(header.nextToken());
        int colCount = Integer.parseInt(header.nextToken());
        long[][] grid = new long[rowCount][colCount];
        for (int i = 0; i < rowCount; i += 1) {
            StringTokenizer tokens = new StringTokenizer(reader.readLine());
            for (int j = 0; j < colCount; j += 1) grid[i][j] = Long.parseLong(tokens.nextToken());
        }

        long[] result = spiralOrder(grid);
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
      {
        id: 'sample-1',
        input: '3 3\n1 2 3\n4 5 6\n7 8 9\n',
        expectedOutput: '1 2 3 6 9 8 7 4 5',
        hidden: false,
      },
      {
        id: 'sample-2',
        input: '3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n',
        expectedOutput: '1 2 3 4 8 12 11 10 9 5 6 7',
        hidden: false,
      }
    ],
  },
  {
    id: 'search-in-rotated-sorted-array',
    title: 'Search in Rotated Sorted Array',
    topic: 'Binary search',
    topicGroup: 'Binary Search',
    difficulty: 'Intermediate',
    summary: 'Find a target in a sorted array that was rotated at an unknown pivot.',
    description:
      'An array of distinct integers was originally sorted in ascending order and then rotated at an unknown pivot. For example, [1, 2, 3, 4, 5, 6, 7] might become [4, 5, 6, 7, 1, 2, 3]. Given the rotated array and a target value, return the 0-based index of the target if it is present, or -1 if it is not. Aim for O(log n) time.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated distinct integers forming a rotated sorted array. Line 3: the target integer.',
    outputFormat: 'Print the 0-based index of the target in the array, or -1 when the target is absent.',
    constraints: [
      '1 <= n <= 100,000',
      '-1,000,000,000 <= numbers[i], target <= 1,000,000,000',
      'All numbers in the array are distinct.',
    ],
    examples: [
      {
        input: '7\n4 5 6 7 0 1 2\n0',
        output: '4',
        explanation: 'The value 0 is stored at index 4.',
      },
      {
        input: '7\n4 5 6 7 0 1 2\n3',
        output: '-1',
        explanation: 'The value 3 is not in the array.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)
const target = Number(lines[2])

function search(values, target) {
  // TODO: return the index of goal, or -1 when it is absent
  return 0
}

const result = search(numbers, target)
console.log(result)
`,
      python: String.raw`import sys


def search(values, target):
    # TODO: return the index of goal, or -1 when it is absent
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    target = int(lines[2])
    result = search(nums, target)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long search(const vector<long long>& values, long long target) {
    // TODO: return the index of goal, or -1 when it is absent
    return 0;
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

    long long result = search(numbers, target);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long search(long[] values, long target) {
        // TODO: return the index of goal, or -1 when it is absent
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());
        long target = Long.parseLong(reader.readLine().trim());

        long result = search(numbers, target);
        System.out.println(result);
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '7\n4 5 6 7 0 1 2\n0\n', expectedOutput: '4', hidden: false },
      { id: 'sample-2', input: '7\n4 5 6 7 0 1 2\n3\n', expectedOutput: '-1', hidden: false }
    ],
  },
  {
    id: 'top-k-frequent-elements',
    title: 'Top K Frequent Elements',
    topic: 'Hash map and heaps',
    topicGroup: 'Heaps',
    difficulty: 'Intermediate',
    summary: 'Return the k values that appear most often in an array.',
    description:
      'Given an array of integers and an integer k, find the k values that appear most often. Sort the result by frequency from highest to lowest. When two values have the same frequency, the smaller value comes first. Print the first k values in that order.',
    inputFormat: 'Line 1: two space-separated integers n and k, where n is the number of integers and k is how many values to return. Line 2: n space-separated integers.',
    outputFormat: 'Print k space-separated integers ordered by decreasing frequency, breaking ties by smaller value first.',
    constraints: [
      '1 <= n <= 100,000',
      '1 <= k <= number of distinct values in the array',
      '-1,000,000,000 <= numbers[i] <= 1,000,000,000',
    ],
    examples: [
      {
        input: '6 2\n1 1 1 2 2 3',
        output: '1 2',
        explanation: '1 appears three times and 2 appears twice, so they are the two most frequent values.',
      },
      {
        input: '6 2\n4 4 4 1 2 2',
        output: '4 2',
        explanation: '4 appears three times, 2 appears twice, and 1 appears once.',
      },
    ],
    starterCode: {
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const [n, k] = lines[0].split(/\s+/).map(Number)
const numbers = lines[1].split(/\s+/).map(Number)

function topKFrequent(values, k) {
  // TODO: return the k most frequent values, ties broken by smaller value first
  return []
}

const result = topKFrequent(numbers, k)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def top_k_frequent(values, k):
    # TODO: return the k most frequent values, ties broken by smaller value first
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n, k = map(int, lines[0].split())
    nums = list(map(int, lines[1].split()))
    result = top_k_frequent(nums, k)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> topKFrequent(const vector<long long>& values, long long k) {
    // TODO: return the k most frequent values, ties broken by smaller value first
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    vector<long long> result = topKFrequent(numbers, k);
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
    static long[] topKFrequent(long[] values, long k) {
        // TODO: return the k most frequent values, ties broken by smaller value first
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer header = new StringTokenizer(reader.readLine());
        int n = Integer.parseInt(header.nextToken());
        int k = Integer.parseInt(header.nextToken());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long[] result = topKFrequent(numbers, k);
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
      { id: 'sample-1', input: '6 2\n1 1 1 2 2 3\n', expectedOutput: '1 2', hidden: false },
      { id: 'sample-2', input: '6 2\n4 4 4 1 2 2\n', expectedOutput: '4 2', hidden: false }
    ],
  },
]
