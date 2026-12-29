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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function maxSubarray(values) {
  // TODO: return the largest sum of a non-empty contiguous subarray
  return 0
}

const result = maxSubarray(numbers)
console.log(result)
`,
      python: String.raw`import sys


def max_subarray(values):
    # TODO: return the largest sum of a non-empty contiguous subarray
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = max_subarray(nums)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long maxSubarray(const vector<long long>& values) {
    // TODO: return the largest sum of a non-empty contiguous subarray
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    long long result = maxSubarray(numbers);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long maxSubarray(long[] values) {
        // TODO: return the largest sum of a non-empty contiguous subarray
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long result = maxSubarray(numbers);
        System.out.println(result);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function productExceptSelf(values) {
  // TODO: return an array where result[i] is the product of all other values
  return []
}

const result = productExceptSelf(numbers)
console.log(result.join(' '))
`,
      python: String.raw`import sys


def product_except_self(values):
    # TODO: return an array where result[i] is the product of all other values
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    result = product_except_self(nums)
    print(*result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<long long> productExceptSelf(const vector<long long>& values) {
    // TODO: return an array where result[i] is the product of all other values
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<long long> numbers(n);
    for (long long &value : numbers) cin >> value;

    vector<long long> result = productExceptSelf(numbers);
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
    static long[] productExceptSelf(long[] values) {
        // TODO: return an array where result[i] is the product of all other values
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        long[] numbers = new long[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) numbers[i] = Long.parseLong(tokens.nextToken());

        long[] result = productExceptSelf(numbers);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const n = Number(lines[0])
const words = lines[1].split(/\s+/)

function groupAnagrams(words) {
  // TODO: return groups (each an array of words) sorted as described
  return []
}

const result = groupAnagrams(words)
console.log(result.map((group) => group.join(' ')).join('\n'))
`,
      python: String.raw`import sys


def group_anagrams(words):
    # TODO: return groups (each an array of words) sorted as described
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    words = lines[1].split()
    result = group_anagrams(words)
    print("\n".join(" ".join(group) for group in result))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

vector<vector<string>> groupAnagrams(const vector<string>& words) {
    // TODO: return groups (each an array of words) sorted as described
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<string> words(n);
    for (string &word : words) cin >> word;

    vector<vector<string>> result = groupAnagrams(words);
    for (const auto &group : result) {
        for (size_t i = 0; i < group.size(); i += 1) {
            if (i > 0) cout << ' ';
            cout << group[i];
        }
        cout << '\n';
    }
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static List<List<String>> groupAnagrams(String[] words) {
        // TODO: return groups (each an array of words) sorted as described
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        String[] words = new String[n];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < n; i += 1) words[i] = tokens.nextToken();

        List<List<String>> result = groupAnagrams(words);
        for (List<String> group : result) {
            System.out.println(String.join(" ", group));
        }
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim().split(/\r?\n/)
const lines = input
const amount = Number(lines[0])
const k = Number(lines[1])
const coins = lines[2].split(/\s+/).map(Number)

function minCoins(amount, coins) {
  // TODO: return the minimum number of coins, or -1 if it is impossible
  return 0
}

const result = minCoins(amount, coins)
console.log(result)
`,
      python: String.raw`import sys


def min_coins(amount, coins):
    # TODO: return the minimum number of coins, or -1 if it is impossible
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    amount = int(lines[0])
    k = int(lines[1])
    coins = list(map(int, lines[2].split()))
    result = min_coins(amount, coins)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long minCoins(long long amount, const vector<long long>& coins) {
    // TODO: return the minimum number of coins, or -1 if it is impossible
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long amount;
    int k;
    cin >> amount >> k;
    vector<long long> coins(k);
    for (long long &coin : coins) cin >> coin;

    long long result = minCoins(amount, coins);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long minCoins(long amount, long[] coins) {
        // TODO: return the minimum number of coins, or -1 if it is impossible
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long amount = Long.parseLong(reader.readLine().trim());
        int k = Integer.parseInt(reader.readLine().trim());
        long[] coins = new long[k];
        StringTokenizer tokens = new StringTokenizer(reader.readLine());
        for (int i = 0; i < k; i += 1) coins[i] = Long.parseLong(tokens.nextToken());

        long result = minCoins(amount, coins);
        System.out.println(result);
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
      javascript: String.raw`const fs = require('node:fs')
const input = fs.readFileSync(0, 'utf8').trim()
const n = Number(input)

function climbWays(n) {
  // TODO: return the number of distinct ways to climb the stairs
  return 0
}

const result = climbWays(n)
console.log(result)
`,
      python: String.raw`import sys


def climb_ways(n):
    # TODO: return the number of distinct ways to climb the stairs
    return 0


def main():
    n = int(sys.stdin.read().strip())
    result = climb_ways(n)
    print(result)


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

long long climbWays(long long n) {
    // TODO: return the number of distinct ways to climb the stairs
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    cin >> n;

    long long result = climbWays(n);
    cout << result << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static long climbWays(long n) {
        // TODO: return the number of distinct ways to climb the stairs
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        long n = Long.parseLong(reader.readLine().trim());

        long result = climbWays(n);
        System.out.println(result);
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
