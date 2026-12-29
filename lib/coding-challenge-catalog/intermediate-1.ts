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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)
const target = Number(lines[2])

function search(values, target) {
  // TODO: return the index of goal, or -1 when it is missing
  return 0
}

const result = search(numbers, target)
console.log(result)
`,
      python: String.raw`import sys


def search(values, target):
    # TODO: return the index of goal, or -1 when it is missing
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
    // TODO: return the index of goal, or -1 when it is missing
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
        // TODO: return the index of goal, or -1 when it is missing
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const first = lines[0].trim()
const second = lines[1].trim()

function isAnagram(first, second) {
  // TODO: return true when first and second are anagrams
  return false
}

const result = isAnagram(first, second)
console.log(result ? 'true' : 'false')
`,
      python: String.raw`import sys


def is_anagram(first, second):
    # TODO: return True when first and second are anagrams
    return False


def main():
    lines = sys.stdin.read().strip().splitlines()
    first = lines[0].strip()
    second = lines[1].strip()
    result = is_anagram(first, second)
    print("true" if result else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool isAnagram(const string& first, const string& second) {
    // TODO: return true when first and second are anagrams
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string first, second;
    cin >> first >> second;

    bool result = isAnagram(first, second);
    cout << (result ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean isAnagram(String first, String second) {
        // TODO: return true when first and second are anagrams
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String first = reader.readLine();
        if (first == null) first = "";
        String second = reader.readLine();
        if (second == null) second = "";
        first = first.trim();
        second = second.trim();

        boolean result = isAnagram(first, second);
        System.out.println(result ? "true" : "false");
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function moveZeroes(values) {
  // TODO: return the array with all zeroes moved to the end
  return values
}

const result = moveZeroes(numbers)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def move_zeroes(values):
    # TODO: return the array with all zeroes moved to the end
    return values


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = move_zeroes(nums)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> moveZeroes(const vector<long long>& values) {
    // TODO: return the array with all zeroes moved to the end
    return values;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    vector<long long> result = moveZeroes(numbers);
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
    static long[] moveZeroes(long[] values) {
        // TODO: return the array with all zeroes moved to the end
        return values;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long[] result = moveZeroes(numbers);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const m = Number(lines[0])
const first = lines[1].split(/\s+/).map(Number)
const n = Number(lines[2])
const second = lines[3].split(/\s+/).map(Number)

function mergeSorted(left, right) {
  // TODO: return one sorted array containing all values from left and right
  return []
}

const result = mergeSorted(first, second)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def merge_sorted(left, right):
    # TODO: return one sorted array containing all values from left and right
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    m = int(lines[0])
    first = list(map(int, lines[1].split()))
    n = int(lines[2])
    second = list(map(int, lines[3].split()))
    result = merge_sorted(first, second)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> mergeSorted(const vector<long long>& left, const vector<long long>& right) {
    // TODO: return one sorted array containing all values from left and right
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int m;
    cin >> m;
    vector<long long> first(m);
    for (long long &value : first) cin >> value;
    int n;
    cin >> n;
    vector<long long> second(n);
    for (long long &value : second) cin >> value;

    vector<long long> result = mergeSorted(first, second);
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
    static long[] mergeSorted(long[] left, long[] right) {
        // TODO: return one sorted array containing all values from left and right
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int m = Integer.parseInt(reader.readLine().trim());
        long[] first = new long[m];
        StringTokenizer firstTokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < m; i += 1) first[i] = Long.parseLong(firstTokens.nextToken());
        int n = Integer.parseInt(reader.readLine().trim());
        long[] second = new long[n];
        StringTokenizer secondTokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) second[i] = Long.parseLong(secondTokens.nextToken());

        long[] result = mergeSorted(first, second);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function maxProfit(values) {
  // TODO: return the maximum profit from one buy and a later sell
  return 0
}

const result = maxProfit(numbers)
console.log(result)
`,
      python: String.raw`import sys


def max_profit(values):
    # TODO: return the maximum profit from one buy and a later sell
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = max_profit(nums)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long maxProfit(const vector<long long>& values) {
    // TODO: return the maximum profit from one buy and a later sell
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    long long result = maxProfit(numbers);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long maxProfit(long[] values) {
        // TODO: return the maximum profit from one buy and a later sell
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long result = maxProfit(numbers);
        System.out.println(result);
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
