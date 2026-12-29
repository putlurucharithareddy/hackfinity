import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const ADVANCED_CHALLENGES_2: CodingChallenge[] = [
  {
    id: 'kth-largest-element',
    title: 'Kth Largest Element',
    topic: 'Heaps and sorting',
    topicGroup: 'Heaps',
    difficulty: 'Advanced',
    summary: 'Return the k-th largest value in an unsorted array.',
    description:
      'Given an unsorted array of integers and an integer k, return the k-th largest value when the array is sorted in descending order. Count duplicates separately: for [3, 3, 2], the second largest value is 3.',
    inputFormat: 'Line 1: n and k separated by a space. Line 2: n space-separated integers.',
    outputFormat: 'A single integer: the k-th largest value in the array.',
    constraints: [
      '1 <= k <= n <= 100,000',
      '-1,000,000,000 <= numbers[i] <= 1,000,000,000',
      'Duplicates are counted as separate positions in the sorted order.',
    ],
    examples: [
      {
        input: '6 2\n3 2 1 5 6 4',
        output: '5',
        explanation:
          'Sorted in descending order the array is 6, 5, 4, 3, 2, 1, so the second largest is 5.',
      },
      {
        input: '5 4\n3 2 3 1 2',
        output: '2',
        explanation: 'Descending order is 3, 3, 2, 2, 1, so the fourth largest value is 2.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const [n, k] = lines[0].split(/\s+/).map(Number)
const numbers = lines[1].split(/\s+/).map(Number)

function kthLargest(values, rank) {
  // TODO: return the rank-th largest value (rank is 1-based)
  return values[0]
}

console.log(kthLargest(numbers, k))
`,
      python: String.raw`import sys


def kth_largest(values, rank):
    # TODO: return the rank-th largest value (rank is 1-based)
    return values[0]


def main():
    lines = sys.stdin.read().strip().splitlines()
    n, k = map(int, lines[0].split())
    values = list(map(int, lines[1].split()))
    print(kth_largest(values, k))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> values(n);
    for (long long &value : values) cin >> value;

    // TODO: print the k-th largest value (k is 1-based)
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
        int k = Integer.parseInt(header.nextToken());
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        long[] values = new long[n];
        for (int i = 0; i < n; i++) values[i] = Long.parseLong(tokens.nextToken());

        // TODO: print the k-th largest value (k is 1-based)
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '6 2\n3 2 1 5 6 4\n', expectedOutput: '5', hidden: false },
      { id: 'sample-2', input: '5 4\n3 2 3 1 2\n', expectedOutput: '2', hidden: false }
    ],
  },
  {
    id: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    topic: 'Two pointers',
    topicGroup: 'Two Pointers',
    difficulty: 'Advanced',
    summary: 'Calculate how much rainwater can be trapped between bars.',
    description:
      'Given n non-negative integers representing an elevation map where each bar has width 1, compute how many units of rainwater can be trapped after it rains.',
    inputFormat:
      'Line 1: n, the number of bars. Line 2: n space-separated non-negative integers representing bar heights.',
    outputFormat: 'A single integer: the total units of trapped rainwater.',
    constraints: [
      '1 <= n <= 100,000',
      '0 <= height[i] <= 100,000',
      'Water above a bar is limited by the shorter of the tallest bar to its left and the tallest bar to its right.',
    ],
    examples: [
      {
        input: '12\n0 1 0 2 1 0 1 3 2 1 2 1',
        output: '6',
        explanation: 'The bars hold 6 units of water in the valleys between taller bars.',
      },
      {
        input: '6\n4 2 0 3 2 5',
        output: '9',
        explanation: 'The four middle bars hold 2, 4, 1, and 2 units of water, totaling 9.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const heights = lines[1].split(/\s+/).map(Number)

function trapWater(values) {
  // TODO: return the total units of trapped rainwater
  return 0
}

console.log(trapWater(heights))
`,
      python: String.raw`import sys


def trap_water(values):
    # TODO: return the total units of trapped rainwater
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    heights = list(map(int, lines[1].split()))
    print(trap_water(heights))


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
    vector<long long> heights(n);
    for (long long &height : heights) cin >> height;

    // TODO: print the total units of trapped rainwater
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
        long[] heights = new long[n];
        for (int i = 0; i < n; i++) heights[i] = Long.parseLong(tokens.nextToken());

        // TODO: print the total units of trapped rainwater
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '12\n0 1 0 2 1 0 1 3 2 1 2 1\n',
        expectedOutput: '6',
        hidden: false,
      },
      { id: 'sample-2', input: '6\n4 2 0 3 2 5\n', expectedOutput: '9', hidden: false }
    ],
  },
  {
    id: 'merge-overlapping-intervals',
    title: 'Merge Overlapping Intervals',
    topic: 'Sorting and intervals',
    topicGroup: 'Sorting',
    difficulty: 'Advanced',
    summary: 'Combine intervals that overlap or touch.',
    description:
      'Given a list of closed intervals [start, end], merge every pair that overlaps or touches. Two intervals merge when the next start is less than or equal to the current end. Print the merged intervals sorted by start, one per line.',
    inputFormat:
      'Line 1: n, the number of intervals. Each of the next n lines contains two integers, start and end.',
    outputFormat: 'Each merged interval on its own line as two space-separated integers, sorted by start.',
    constraints: [
      '1 <= n <= 10,000',
      'start <= end',
      '-1,000,000,000 <= start, end <= 1,000,000,000',
      'Intervals that merely touch, such as [1, 4] and [4, 5], are merged.',
    ],
    examples: [
      {
        input: '4\n1 3\n2 6\n8 10\n15 18',
        output: '1 6\n8 10\n15 18',
        explanation: '[1, 3] and [2, 6] overlap and merge into [1, 6]; the other two intervals stand alone.',
      },
      {
        input: '2\n1 4\n4 5',
        output: '1 5',
        explanation: 'The intervals touch at 4, so they merge into [1, 5].',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const intervals = lines.slice(1, n + 1).map((line) => line.split(/\s+/).map(Number))

function mergeIntervals(items) {
  // TODO: return the merged intervals sorted by start
  return items
}

console.log(mergeIntervals(intervals).map(([start, end]) => start + ' ' + end).join('\n'))
`,
      python: String.raw`import sys


def merge_intervals(intervals):
    # TODO: return the merged intervals sorted by start
    return intervals


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    intervals = [list(map(int, line.split())) for line in lines[1 : n + 1]]
    merged = merge_intervals(intervals)
    print("\n".join(str(start) + " " + str(end) for start, end in merged))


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
    vector<pair<long long, long long>> intervals(n);
    for (auto &[start, end] : intervals) cin >> start >> end;

    // TODO: merge overlapping intervals, sort them, and print one per line
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[][] intervals = new long[n][2];
        for (int i = 0; i < n; i++) {
            StringTokenizer tokens = new StringTokenizer(reader.readLine());
            intervals[i][0] = Long.parseLong(tokens.nextToken());
            intervals[i][1] = Long.parseLong(tokens.nextToken());
        }

        // TODO: merge overlapping intervals, sort them, and print one per line
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '4\n1 3\n2 6\n8 10\n15 18\n',
        expectedOutput: '1 6\n8 10\n15 18',
        hidden: false,
      },
      { id: 'sample-2', input: '2\n1 4\n4 5\n', expectedOutput: '1 5', hidden: false }
    ],
  },
  {
    id: 'word-break',
    title: 'Word Break',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Check whether a string can be split into dictionary words.',
    description:
      'Given a string s and a dictionary of words, return true if s can be segmented into a sequence of one or more dictionary words. The same dictionary word may be used multiple times.',
    inputFormat:
      'Line 1: string s, containing only lowercase English letters. Line 2: k, the number of dictionary words. Line 3: k space-separated lowercase words.',
    outputFormat: 'Print true if s can be segmented into dictionary words, otherwise print false. Use lowercase letters.',
    constraints: [
      '1 <= length(s) <= 300',
      '1 <= k <= 1,000',
      '1 <= length of each dictionary word <= 300',
      'Dictionary words are distinct and contain only lowercase English letters.',
    ],
    examples: [
      {
        input: 'leetcode\n2\nleet code',
        output: 'true',
        explanation: '"leetcode" splits into "leet" + "code".',
      },
      {
        input: 'applepenapple\n2\napple pen',
        output: 'true',
        explanation: '"applepenapple" splits into "apple" + "pen" + "apple".',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const word = lines[0]
const words = lines[2].split(/\s+/)

function canSegment(value, dictionary) {
  // TODO: return true when value can be split into dictionary words
  return false
}

console.log(canSegment(word, words) ? 'true' : 'false')
`,
      python: String.raw`import sys


def can_segment(value, dictionary):
    # TODO: return True when value can be split into dictionary words
    return False


def main():
    lines = sys.stdin.read().strip().splitlines()
    word = lines[0]
    k = int(lines[1])
    words = lines[2].split()
    print("true" if can_segment(word, words) else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

bool canSegment(const string &value, const vector<string> &dictionary) {
    // TODO: return true when value can be split into dictionary words
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string word;
    cin >> word;
    int k;
    cin >> k;
    vector<string> words(k);
    for (string &item : words) cin >> item;
    cout << (canSegment(word, words) ? "true" : "false") << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean canSegment(String value, String[] dictionary) {
        // TODO: return true when value can be split into dictionary words
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String word = reader.readLine().trim();
        int k = Integer.parseInt(reader.readLine().trim());
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        String[] words = new String[k];
        for (int i = 0; i < k; i++) words[i] = tokens.nextToken();
        System.out.println(canSegment(word, words) ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'leetcode\n2\nleet code\n', expectedOutput: 'true', hidden: false },
      {
        id: 'sample-2',
        input: 'applepenapple\n2\napple pen\n',
        expectedOutput: 'true',
        hidden: false,
      }
    ],
  },
  {
    id: 'longest-substring',
    title: 'Longest Unique Substring',
    topic: 'Sliding windows',
    topicGroup: 'Sliding Window',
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
      javascript: String.raw`const input = require('node:fs').readFileSync(0, 'utf8').trim()

function longestUnique(value) {
  // TODO: return the length of the longest substring without repeating characters
  return 0
}

console.log(longestUnique(input))
`,
      python: String.raw`import sys


def longest_unique(value):
    # TODO: return the length of the longest substring without repeating characters
    return 0


def main():
    value = sys.stdin.read().strip()
    print(longest_unique(value))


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

    // TODO: compute and print the longest unique substring length
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static int longestUnique(String value) {
        // TODO: return the length of the longest substring without repeating characters
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String value = reader.readLine().trim();
        System.out.println(longestUnique(value));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'abcabcbb\n', expectedOutput: '3', hidden: false },
      { id: 'sample-2', input: 'pwwkew\n', expectedOutput: '3', hidden: false }
    ],
  },
]
