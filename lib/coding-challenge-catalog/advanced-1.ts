import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const ADVANCED_CHALLENGES_1: CodingChallenge[] = [
  {
    id: 'maximum-subarray-sum',
    title: 'Maximum Subarray Sum',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Find the largest sum of any non-empty contiguous subarray.',
    description:
      'Given an array of integers that may include negative values, find the contiguous subarray with the largest sum and return that sum. The subarray must contain at least one element.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'A single integer: the largest sum of any non-empty contiguous subarray.',
    constraints: [
      '1 <= n <= 100,000',
      '-10,000 <= numbers[i] <= 10,000',
      'The chosen subarray must contain at least one element.',
    ],
    examples: [
      {
        input: '9\n-2 1 -3 4 -1 2 1 -5 4',
        output: '6',
        explanation: 'The subarray [4, -1, 2, 1] has the largest sum, 6.',
      },
      {
        input: '1\n1',
        output: '1',
        explanation: 'The only valid subarray is [1], with sum 1.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function maxSubarray(values) {
  // TODO: return the largest sum of a non-empty contiguous subarray
  return 0
}

console.log(maxSubarray(numbers))
`,
      python: String.raw`import sys


def max_subarray(values):
    # TODO: return the largest sum of a non-empty contiguous subarray
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    values = list(map(int, lines[1].split()))
    print(max_subarray(values))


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

    // TODO: print the largest sum of a non-empty contiguous subarray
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

        // TODO: print the largest sum of a non-empty contiguous subarray
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '9\n-2 1 -3 4 -1 2 1 -5 4\n',
        expectedOutput: '6',
        hidden: false,
      },
      { id: 'sample-2', input: '1\n1\n', expectedOutput: '1', hidden: false }
    ],
  },
  {
    id: 'product-of-array-except-self',
    title: 'Product of Array Except Self',
    topic: 'Prefix and suffix products',
    topicGroup: 'Arrays',
    difficulty: 'Advanced',
    summary: 'Return the product of every other element for each position.',
    description:
      'Given an array of n integers, return an array where position i holds the product of every element except numbers[i]. Solve it without using division and in O(n) time.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat:
      'n space-separated integers on a single line, where the i-th value is the product of all elements except numbers[i].',
    constraints: [
      '2 <= n <= 100,000',
      '-10 <= numbers[i] <= 10',
      'Every result fits in a signed 64-bit integer because the tests keep the products small.',
      'Solve the problem without using division.',
    ],
    examples: [
      {
        input: '4\n1 2 3 4',
        output: '24 12 8 6',
        explanation:
          'For index 0 the product is 2 × 3 × 4 = 24; for index 1 it is 1 × 3 × 4 = 12, and so on.',
      },
      {
        input: '5\n-1 1 0 -3 3',
        output: '0 0 9 0 0',
        explanation:
          'Any product that includes the zero is 0, and only index 2 excludes it, giving -1 × 1 × -3 × 3 = 9.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function productExceptSelf(values) {
  // TODO: return an array where result[i] is the product of all other values
  return values
}

console.log(productExceptSelf(numbers).join(' '))
`,
      python: String.raw`import sys


def product_except_self(values):
    # TODO: return an array where result[i] is the product of all other values
    return values


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    values = list(map(int, lines[1].split()))
    print(*product_except_self(values))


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

    // TODO: print result[i], the product of every value except values[i]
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

        // TODO: print result[i], the product of every value except values[i]
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4\n1 2 3 4\n', expectedOutput: '24 12 8 6', hidden: false },
      { id: 'sample-2', input: '5\n-1 1 0 -3 3\n', expectedOutput: '0 0 9 0 0', hidden: false }
    ],
  },
  {
    id: 'group-anagrams',
    title: 'Group Anagrams',
    topic: 'Hash maps and strings',
    topicGroup: 'Strings',
    difficulty: 'Advanced',
    summary: 'Group words that are anagrams of each other.',
    description:
      'Given a list of lowercase words, group the words that are anagrams of one another. Print each group on its own line with its words sorted alphabetically and separated by spaces. Order the groups by their first word alphabetically. Keep duplicate words in the group where they appear in the input.',
    inputFormat: 'Line 1: n, the number of words. Line 2: n space-separated lowercase words.',
    outputFormat:
      'One line per group. Words inside a group are sorted alphabetically and separated by single spaces; groups are ordered by their first word.',
    constraints: [
      '1 <= n <= 10,000',
      'Each word contains only lowercase English letters and has length at least 1.',
      'Words may repeat in the input, and every occurrence stays in its group.',
    ],
    examples: [
      {
        input: '6\neat tea tan ate nat bat',
        output: 'ate eat tea\nbat\nnat tan',
        explanation:
          'The groups are {eat, tea, ate}, {bat}, and {tan, nat}. Sorting each group and ordering groups by first word gives this output.',
      },
      {
        input: '1\na',
        output: 'a',
        explanation: 'A single word forms one group by itself.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const words = lines[1].split(/\s+/)

function groupAnagrams(values) {
  // TODO: return groups (each an array of words) sorted as described
  return [values]
}

console.log(groupAnagrams(words).map((group) => group.join(' ')).join('\n'))
`,
      python: String.raw`import sys


def group_anagrams(values):
    # TODO: return groups (each a list of words) sorted as described
    return [values]


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    words = lines[1].split()
    formatted = [" ".join(group) for group in group_anagrams(words)]
    print("\n".join(formatted))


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

    // TODO: group the anagrams, sort each group, sort the groups, and print them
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
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = tokens.nextToken();

        // TODO: group the anagrams, sort each group, sort the groups, and print them
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '6\neat tea tan ate nat bat\n',
        expectedOutput: 'ate eat tea\nbat\nnat tan',
        hidden: false,
      },
      { id: 'sample-2', input: '1\na\n', expectedOutput: 'a', hidden: false }
    ],
  },
  {
    id: 'coin-change',
    title: 'Coin Change',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Find the fewest coins needed to make an amount.',
    description:
      'You are given an amount and a list of coin denominations. Return the minimum number of coins needed to make exactly that amount. You may use each denomination any number of times. If the amount cannot be formed, return -1.',
    inputFormat:
      'Line 1: amount, a non-negative integer. Line 2: k, the number of coin denominations. Line 3: k space-separated positive integers.',
    outputFormat: 'A single integer: the minimum number of coins, or -1 if the amount cannot be formed.',
    constraints: [
      '0 <= amount <= 10,000',
      '1 <= k <= 100',
      '1 <= coins[i] <= 1,000',
      'Each coin denomination can be used any number of times.',
    ],
    examples: [
      {
        input: '11\n3\n1 2 5',
        output: '3',
        explanation: 'The fewest coins are 5 + 5 + 1, which uses 3 coins.',
      },
      {
        input: '3\n1\n2',
        output: '-1',
        explanation: 'An amount of 3 cannot be made from 2-value coins alone.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const amount = Number(lines[0])
const coins = lines[2].split(/\s+/).map(Number)

function minCoins(target, values) {
  // TODO: return the minimum number of coins, or -1 if it is impossible
  return -1
}

console.log(minCoins(amount, coins))
`,
      python: String.raw`import sys


def min_coins(target, values):
    # TODO: return the minimum number of coins, or -1 if it is impossible
    return -1


def main():
    lines = sys.stdin.read().strip().splitlines()
    amount = int(lines[0])
    k = int(lines[1])
    coins = list(map(int, lines[2].split()))
    print(min_coins(amount, coins))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int amount, k;
    cin >> amount >> k;
    vector<int> coins(k);
    for (int &coin : coins) cin >> coin;

    // TODO: print the minimum number of coins, or -1 if it is impossible
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int amount = Integer.parseInt(reader.readLine().trim());
        int k = Integer.parseInt(reader.readLine().trim());
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        int[] coins = new int[k];
        for (int i = 0; i < k; i++) coins[i] = Integer.parseInt(tokens.nextToken());

        // TODO: print the minimum number of coins, or -1 if it is impossible
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '11\n3\n1 2 5\n', expectedOutput: '3', hidden: false },
      { id: 'sample-2', input: '3\n1\n2\n', expectedOutput: '-1', hidden: false }
    ],
  },
  {
    id: 'climbing-stairs-ways',
    title: 'Climbing Stairs Ways',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Count the number of ways to climb n stairs one or two steps at a time.',
    description:
      'You are climbing a staircase with n steps. Each move you can climb either 1 step or 2 steps. Return the number of distinct ways to reach the top.',
    inputFormat: 'A single integer n, the number of steps.',
    outputFormat: 'A single integer: the number of distinct ways to climb n steps.',
    constraints: ['1 <= n <= 45', 'The answer fits in a signed 32-bit integer.'],
    examples: [
      {
        input: '2',
        output: '2',
        explanation: 'You can climb 1 + 1 or 2.',
      },
      {
        input: '3',
        output: '3',
        explanation: 'The three ways are 1 + 1 + 1, 1 + 2, and 2 + 1.',
      },
    ],
    starterCode: {
      javascript: String.raw`const n = Number(require('node:fs').readFileSync(0, 'utf8').trim())

function climbWays(steps) {
  // TODO: return the number of distinct ways to climb the stairs
  return 0
}

console.log(climbWays(n))
`,
      python: String.raw`import sys


def climb_ways(steps):
    # TODO: return the number of distinct ways to climb the stairs
    return 0


def main():
    n = int(sys.stdin.read().strip())
    print(climb_ways(n))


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

    // TODO: print the number of distinct ways to climb n stairs
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static int climbWays(int steps) {
        // TODO: return the number of distinct ways to climb the stairs
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        System.out.println(climbWays(n));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '2\n', expectedOutput: '2', hidden: false },
      { id: 'sample-2', input: '3\n', expectedOutput: '3', hidden: false }
    ],
  },
]
