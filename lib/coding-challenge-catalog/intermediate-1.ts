import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const INTERMEDIATE_CHALLENGES_1: CodingChallenge[] = [
  {
    id: 'binary-search',
    title: 'Binary Search',
    topic: 'Searching',
    topicGroup: 'Binary Search',
    difficulty: 'Intermediate',
    summary: 'Find the index of a target value in a sorted array.',
    description:
      'Given a strictly increasing array of integers and a target value, return the 0-based index of the target. If the target is not in the array, return -1. Aim for O(log n) comparisons.',
    inputFormat:
      'Line 1: n, the number of integers. Line 2: n strictly increasing space-separated integers. Line 3: the target integer.',
    outputFormat: 'The 0-based index of the target, or -1 when the target is absent.',
    constraints: [
      '1 <= n <= 200,000',
      '-1,000,000,000 <= numbers[i], target <= 1,000,000,000',
      'All values in the array are distinct and sorted in strictly increasing order.',
    ],
    examples: [
      {
        input: '5\n-1 0 3 5 9\n9',
        output: '4',
        explanation: '9 is the last element, at index 4.',
      },
      {
        input: '6\n1 2 3 4 5 6\n0',
        output: '-1',
        explanation: '0 is smaller than every element, so it is not present.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)
const target = Number(lines[2])

function search(values, goal) {
  // TODO: return the index of goal, or -1 when it is missing
  return -1
}

console.log(search(numbers, target))
`,
      python: String.raw`import sys


def search(values, goal):
    # TODO: return the index of goal, or -1 when it is missing
    return -1


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    values = list(map(int, lines[1].split()))
    target = int(lines[2])
    print(search(values, target))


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
    long long target;
    cin >> target;

    // TODO: print the index of target, or -1 when it is missing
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
        long target = Long.parseLong(reader.readLine().trim());

        // TODO: print the index of target, or -1 when it is missing
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5\n-1 0 3 5 9\n9\n', expectedOutput: '4', hidden: false },
      { id: 'sample-2', input: '6\n1 2 3 4 5 6\n0\n', expectedOutput: '-1', hidden: false }
    ],
  },
  {
    id: 'anagram-check',
    title: 'Anagram Check',
    topic: 'Strings and hashing',
    topicGroup: 'Strings',
    difficulty: 'Intermediate',
    summary: 'Decide whether two strings are anagrams of each other.',
    description:
      'Two strings are anagrams when they contain the same characters with the same counts, even if the order differs. Given two lowercase strings s and t, print true if they are anagrams and false otherwise.',
    inputFormat: 'Line 1: string s. Line 2: string t. Both contain only lowercase English letters.',
    outputFormat: 'Print true when s and t are anagrams, otherwise print false. Use lowercase letters.',
    constraints: ['1 <= length(s), length(t) <= 50,000', 'Both strings contain only lowercase English letters.'],
    examples: [
      {
        input: 'anagram\nnagaram',
        output: 'true',
        explanation: 'Both strings contain three a characters, one g, one m, one n, and one r.',
      },
      {
        input: 'rat\ncar',
        output: 'false',
        explanation: '"rat" contains t while "car" contains c, so the counts differ.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const first = lines[0]
const second = lines[1]

function isAnagram(a, b) {
  // TODO: return true when a and b are anagrams
  return false
}

console.log(isAnagram(first, second) ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_anagram(a, b):
    # TODO: return True when a and b are anagrams
    return False


def main():
    lines = sys.stdin.read().strip().splitlines()
    first = lines[0]
    second = lines[1]
    print("true" if is_anagram(first, second) else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isAnagram(const string &a, const string &b) {
    // TODO: return true when a and b are anagrams
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string first, second;
    cin >> first >> second;
    cout << (isAnagram(first, second) ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static boolean isAnagram(String a, String b) {
        // TODO: return true when a and b are anagrams
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String first = reader.readLine().trim();
        String second = reader.readLine().trim();
        System.out.println(isAnagram(first, second) ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'anagram\nnagaram\n', expectedOutput: 'true', hidden: false },
      { id: 'sample-2', input: 'rat\ncar\n', expectedOutput: 'false', hidden: false }
    ],
  },
  {
    id: 'move-zeroes-to-end',
    title: 'Move Zeroes to End',
    topic: 'Two pointers',
    topicGroup: 'Two Pointers',
    difficulty: 'Intermediate',
    summary: 'Move every zero to the end while keeping other values in order.',
    description:
      'Given an array of integers, move all zeroes to the end of the array while keeping the relative order of the non-zero values. Do this in place, then print the transformed array.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'The transformed array as n space-separated integers on a single line.',
    constraints: ['1 <= n <= 100,000', '-1,000,000,000 <= numbers[i] <= 1,000,000,000'],
    examples: [
      {
        input: '5\n0 1 0 3 12',
        output: '1 3 12 0 0',
        explanation: 'The non-zero values 1, 3, and 12 keep their order, and both zeroes move to the end.',
      },
      {
        input: '4\n0 0 1 0',
        output: '1 0 0 0',
        explanation: 'Only 1 is non-zero, so it moves to the front.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function moveZeroes(values) {
  // TODO: return the array with all zeroes moved to the end
  return values
}

console.log(moveZeroes(numbers).join(' '))
`,
      python: String.raw`import sys


def move_zeroes(values):
    # TODO: return the array with all zeroes moved to the end
    return values


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    values = list(map(int, lines[1].split()))
    print(*move_zeroes(values))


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

    // TODO: move all zeroes to the end, then print the array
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

        // TODO: move all zeroes to the end, then print the array
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '5\n0 1 0 3 12\n', expectedOutput: '1 3 12 0 0', hidden: false },
      { id: 'sample-2', input: '4\n0 0 1 0\n', expectedOutput: '1 0 0 0', hidden: false }
    ],
  },
  {
    id: 'merge-two-sorted-arrays',
    title: 'Merge Two Sorted Arrays',
    topic: 'Two pointers',
    topicGroup: 'Two Pointers',
    difficulty: 'Intermediate',
    summary: 'Merge two sorted arrays into one sorted array.',
    description:
      'You are given two arrays sorted in non-decreasing order. Merge them into a single array that is also sorted in non-decreasing order, keeping duplicate values. Print the merged values on one line.',
    inputFormat:
      'Line 1: n, the length of the first array. Line 2: n sorted space-separated integers. Line 3: m, the length of the second array. Line 4: m sorted space-separated integers.',
    outputFormat: 'n + m space-separated integers in non-decreasing order on a single line.',
    constraints: [
      '1 <= n, m <= 100,000',
      '-1,000,000,000 <= numbers[i] <= 1,000,000,000',
      'Both input arrays are sorted in non-decreasing order.',
    ],
    examples: [
      {
        input: '3\n1 3 5\n3\n2 4 6',
        output: '1 2 3 4 5 6',
        explanation: 'Values are interleaved in sorted order: 1, 2, 3, 4, 5, 6.',
      },
      {
        input: '2\n1 2\n2\n3 4',
        output: '1 2 3 4',
        explanation: 'Every value of the first array is smaller than every value of the second.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const first = lines[1].split(/\s+/).map(Number)
const second = lines[3].split(/\s+/).map(Number)

function mergeSorted(a, b) {
  // TODO: return one sorted array containing all values from a and b
  return a.concat(b)
}

console.log(mergeSorted(first, second).join(' '))
`,
      python: String.raw`import sys


def merge_sorted(a, b):
    # TODO: return one sorted array containing all values from a and b
    return a + b


def main():
    lines = sys.stdin.read().strip().splitlines()
    first = list(map(int, lines[1].split()))
    second = list(map(int, lines[3].split()))
    print(*merge_sorted(first, second))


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
    vector<long long> first(n);
    for (long long &value : first) cin >> value;

    int m;
    cin >> m;
    vector<long long> second(m);
    for (long long &value : second) cin >> value;

    // TODO: print all values from both arrays in sorted order
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long[] readArray(BufferedReader reader, int length) throws IOException {
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        long[] values = new long[length];
        for (int i = 0; i < length; i++) values[i] = Long.parseLong(tokens.nextToken());
        return values;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] first = readArray(reader, n);
        int m = Integer.parseInt(reader.readLine().trim());
        long[] second = readArray(reader, m);

        // TODO: print all values from both arrays in sorted order
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '3\n1 3 5\n3\n2 4 6\n',
        expectedOutput: '1 2 3 4 5 6',
        hidden: false,
      },
      { id: 'sample-2', input: '2\n1 2\n2\n3 4\n', expectedOutput: '1 2 3 4', hidden: false }
    ],
  },
  {
    id: 'best-time-to-buy-and-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    topic: 'Greedy',
    topicGroup: 'Arrays',
    difficulty: 'Intermediate',
    summary: 'Find the largest profit from one buy and one later sell.',
    description:
      'You are given the daily price of a stock. Choose one day to buy a single share and a later day to sell it. Return the maximum profit possible, or 0 if no profitable trade exists.',
    inputFormat:
      'Line 1: n, the number of days. Line 2: n non-negative integers representing the price on each day.',
    outputFormat: 'A single integer: the maximum profit from one buy followed by one later sell.',
    constraints: [
      '1 <= n <= 100,000',
      '0 <= prices[i] <= 10,000',
      'You must buy before you sell, and you may make at most one transaction.',
    ],
    examples: [
      {
        input: '6\n7 1 5 3 6 4',
        output: '5',
        explanation: 'Buy at price 1 and sell at price 6 for a profit of 5.',
      },
      {
        input: '5\n7 6 4 3 1',
        output: '0',
        explanation: 'Prices only fall, so no profitable trade exists and the answer is 0.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const prices = lines[1].split(/\s+/).map(Number)

function maxProfit(values) {
  // TODO: return the maximum profit from one buy and a later sell
  return 0
}

console.log(maxProfit(prices))
`,
      python: String.raw`import sys


def max_profit(values):
    # TODO: return the maximum profit from one buy and a later sell
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    prices = list(map(int, lines[1].split()))
    print(max_profit(prices))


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
    vector<long long> prices(n);
    for (long long &price : prices) cin >> price;

    // TODO: print the maximum profit from one buy and a later sell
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
        long[] prices = new long[n];
        for (int i = 0; i < n; i++) prices[i] = Long.parseLong(tokens.nextToken());

        // TODO: print the maximum profit from one buy and a later sell
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '6\n7 1 5 3 6 4\n', expectedOutput: '5', hidden: false },
      { id: 'sample-2', input: '5\n7 6 4 3 1\n', expectedOutput: '0', hidden: false }
    ],
  },
]
