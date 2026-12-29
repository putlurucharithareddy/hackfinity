import type { CodingChallenge } from '@/lib/coding-challenge-types'

export const ADVANCED_CHALLENGES_3: CodingChallenge[] = [
  {
    id: 'longest-increasing-subsequence',
    title: 'Longest Increasing Subsequence',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Find the length of the longest strictly increasing subsequence.',
    description:
      'Given an array of integers, find the length of the longest strictly increasing subsequence. A subsequence keeps the original order of elements but may skip elements, and each element must be strictly larger than the one before it. For example, the longest strictly increasing subsequence of [10, 9, 2, 5, 3, 7, 101, 18] has length 4.',
    inputFormat: 'Line 1: n, the number of integers. Line 2: n space-separated integers.',
    outputFormat: 'Print a single integer: the length of the longest strictly increasing subsequence.',
    constraints: ['1 <= n <= 100,000', '-1,000,000,000 <= numbers[i] <= 1,000,000,000'],
    examples: [
      {
        input: '8\n10 9 2 5 3 7 101 18',
        output: '4',
        explanation: 'The subsequence [2, 3, 7, 101] is strictly increasing and has length 4; no longer one exists.',
      },
      {
        input: '6\n0 1 0 3 2 3',
        output: '4',
        explanation: 'The subsequence [0, 1, 2, 3] has length 4.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function lisLength(nums) {
  // TODO: return the length of the longest strictly increasing subsequence
  return 0
}

console.log(lisLength(numbers))
`,
      python: String.raw`import sys


def lis_length(nums):
    # TODO: return the length of the longest strictly increasing subsequence
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(lis_length(nums))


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

    // TODO: print the length of the longest strictly increasing subsequence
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

        // TODO: print the length of the longest strictly increasing subsequence
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '8\n10 9 2 5 3 7 101 18\n', expectedOutput: '4', hidden: false },
      { id: 'sample-2', input: '6\n0 1 0 3 2 3\n', expectedOutput: '4', hidden: false }
    ],
  },
  {
    id: 'edit-distance',
    title: 'Edit Distance',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Find the minimum number of edits needed to turn one word into another.',
    description:
      'Given two words, find the minimum number of single-character operations needed to turn the first word into the second. The allowed operations are inserting a character, deleting a character, and replacing a character with another one.',
    inputFormat: 'Line 1: the first word, a non-empty lowercase word. Line 2: the second word, a non-empty lowercase word.',
    outputFormat: 'Print the minimum number of insert, delete, or replace operations needed to convert the first word into the second.',
    constraints: ['1 <= length of each word <= 500', 'Both words contain only lowercase English letters.'],
    examples: [
      {
        input: 'horse\nros',
        output: '3',
        explanation: 'horse -> rorse (replace h with r) -> rose (remove r) -> ros (remove e), three edits in total.',
      },
      {
        input: 'intention\nexecution',
        output: '5',
        explanation: 'intention -> inention (remove t) -> enention (replace i with e) -> exention (replace n with x) -> exection (replace n with c) -> execution (insert u).',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const first = lines[0].trim()
const second = lines[1].trim()

function editDistance(from, to) {
  // TODO: return the minimum number of insert, delete, or replace operations
  return 0
}

console.log(editDistance(first, second))
`,
      python: String.raw`import sys


def edit_distance(source, target):
    # TODO: return the minimum number of insert, delete, or replace operations
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    source = lines[0].strip()
    target = lines[1].strip()
    print(edit_distance(source, target))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int editDistance(const string &source, const string &target) {
    // TODO: return the minimum number of insert, delete, or replace operations
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string first, second;
    cin >> first >> second;

    cout << editDistance(first, second) << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static int editDistance(String source, String target) {
        // TODO: return the minimum number of insert, delete, or replace operations
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        String first = reader.readLine().trim();
        String second = reader.readLine().trim();
        System.out.println(editDistance(first, second));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: 'horse\nros\n', expectedOutput: '3', hidden: false },
      { id: 'sample-2', input: 'intention\nexecution\n', expectedOutput: '5', hidden: false }
    ],
  },
  {
    id: 'knapsack-01',
    title: '0/1 Knapsack Maximum Value',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Pick items to maximize value without going over the bag capacity.',
    description:
      'You have a set of items, each with a weight and a value, and a bag that can carry at most a given capacity. Choose a subset of items to maximize the total value while keeping the total weight within the capacity. Each item may be chosen at most once: either take it or leave it.',
    inputFormat: 'Line 1: two space-separated integers n and capacity, the number of items and the bag capacity. Next n lines: two space-separated integers weight and value for one item.',
    outputFormat: 'Print a single integer: the maximum total value that fits within the capacity.',
    constraints: [
      '1 <= n <= 100',
      '0 <= capacity <= 10,000',
      '1 <= weight <= 10,000',
      '0 <= value <= 1,000,000',
    ],
    examples: [
      {
        input: '4 7\n1 1\n3 4\n4 5\n5 7',
        output: '9',
        explanation: 'Take the items with weight 3 (value 4) and weight 4 (value 5): total weight 7, total value 9.',
      },
      {
        input: '3 50\n10 60\n20 100\n30 120',
        output: '220',
        explanation: 'Take the second and third items: weight 20 + 30 = 50, value 100 + 120 = 220.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const [n, capacity] = lines[0].split(/\s+/).map(Number)
const items = lines.slice(1, n + 1).map((line) => line.split(/\s+/).map(Number))

function knapsack(entries, cap) {
  // TODO: return the maximum total value that fits within cap
  return 0
}

console.log(knapsack(items, capacity))
`,
      python: String.raw`import sys


def knapsack(items, capacity):
    # TODO: return the maximum total value that fits within capacity
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n, capacity = map(int, lines[0].split())
    items = [tuple(map(int, lines[i + 1].split())) for i in range(n)]
    print(knapsack(items, capacity))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, capacity;
    cin >> n >> capacity;
    vector<int> weights(n);
    vector<long long> values(n);
    for (int i = 0; i < n; i++) cin >> weights[i] >> values[i];

    // TODO: print the maximum total value that fits within capacity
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
        int capacity = Integer.parseInt(header.nextToken());
        int[] weights = new int[n];
        long[] values = new long[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer tokens = new StringTokenizer(reader.readLine());
            weights[i] = Integer.parseInt(tokens.nextToken());
            values[i] = Long.parseLong(tokens.nextToken());
        }

        // TODO: print the maximum total value that fits within capacity
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4 7\n1 1\n3 4\n4 5\n5 7\n', expectedOutput: '9', hidden: false },
      { id: 'sample-2', input: '3 50\n10 60\n20 100\n30 120\n', expectedOutput: '220', hidden: false }
    ],
  },
  {
    id: 'house-robber',
    title: 'House Robber',
    topic: 'Dynamic programming',
    topicGroup: 'Dynamic Programming',
    difficulty: 'Advanced',
    summary: 'Collect the most money without robbing two adjacent houses.',
    description:
      'A row of houses holds a certain amount of money, given as an array. You may rob any set of houses, but you cannot rob two houses that are directly next to each other because the alarm would trigger. Find the maximum amount of money you can collect.',
    inputFormat: 'Line 1: n, the number of houses. Line 2: n space-separated non-negative integers, the money in each house.',
    outputFormat: 'Print the maximum amount of money you can collect without robbing two adjacent houses.',
    constraints: ['1 <= n <= 100,000', '0 <= money[i] <= 10,000'],
    examples: [
      {
        input: '4\n1 2 3 1',
        output: '4',
        explanation: 'Rob the first house (1) and the third house (3) for a total of 4.',
      },
      {
        input: '5\n2 7 9 3 1',
        output: '12',
        explanation: 'Rob houses 1, 3, and 5 (money 2 + 9 + 1) for a total of 12.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const money = lines[1].split(/\s+/).map(Number)

function maxMoney(houses) {
  // TODO: return the maximum money you can collect without robbing adjacent houses
  return 0
}

console.log(maxMoney(money))
`,
      python: String.raw`import sys


def max_money(houses):
    # TODO: return the maximum money you can collect without robbing adjacent houses
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    houses = list(map(int, lines[1].split()))
    print(max_money(houses))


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
    vector<long long> money(n);
    for (long long &value : money) cin >> value;

    // TODO: print the maximum money you can collect without robbing adjacent houses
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
        long[] money = new long[n];
        for (int i = 0; i < n; i++) money[i] = Long.parseLong(tokens.nextToken());

        // TODO: print the maximum money you can collect without robbing adjacent houses
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4\n1 2 3 1\n', expectedOutput: '4', hidden: false },
      { id: 'sample-2', input: '5\n2 7 9 3 1\n', expectedOutput: '12', hidden: false }
    ],
  },
  {
    id: 'number-of-islands',
    title: 'Number of Islands',
    topic: 'Graphs',
    topicGroup: 'Graphs',
    difficulty: 'Advanced',
    summary: 'Count groups of connected land cells in a grid.',
    description:
      'Given a grid of 1s (land) and 0s (water), count the number of islands. An island is a group of land cells connected horizontally or vertically. Cells connect only along shared edges, not diagonally, and the grid is surrounded by water on all sides.',
    inputFormat: 'Line 1: two space-separated integers r and c, the number of rows and columns. Next r lines: a string of c characters where 1 is land and 0 is water.',
    outputFormat: 'Print the number of islands in the grid.',
    constraints: ['1 <= r, c <= 200', 'Each grid character is 1 or 0.'],
    examples: [
      {
        input: '4 5\n11110\n11010\n11000\n00000',
        output: '1',
        explanation: 'All land cells belong to one island connected through shared edges.',
      },
      {
        input: '4 5\n11000\n11000\n00100\n00011',
        output: '3',
        explanation: 'There are three islands: the block in the top-left, the single cell in row 3, and the pair in the bottom-right.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const [rows, cols] = lines[0].split(/\s+/).map(Number)
const grid = lines.slice(1, rows + 1).map((row) => row.trim().split(''))

function countIslands(board) {
  // TODO: return the number of 4-directionally connected groups of 1s
  return 0
}

console.log(countIslands(grid))
`,
      python: String.raw`import sys


def count_islands(grid):
    # TODO: return the number of 4-directionally connected groups of "1"s
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    rows, cols = map(int, lines[0].split())
    grid = [list(lines[i + 1].strip()) for i in range(rows)]
    print(count_islands(grid))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows, cols;
    cin >> rows >> cols;
    vector<string> grid(rows);
    for (string &row : grid) cin >> row;

    // TODO: print the number of 4-directionally connected groups of land cells
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer header = new StringTokenizer(reader.readLine());
        int rows = Integer.parseInt(header.nextToken());
        int cols = Integer.parseInt(header.nextToken());
        char[][] grid = new char[rows][cols];
        for (int i = 0; i < rows; i++) grid[i] = reader.readLine().trim().toCharArray();

        // TODO: print the number of 4-directionally connected groups of land cells
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '4 5\n11110\n11010\n11000\n00000\n',
        expectedOutput: '1',
        hidden: false,
      },
      {
        id: 'sample-2',
        input: '4 5\n11000\n11000\n00100\n00011\n',
        expectedOutput: '3',
        hidden: false,
      }
    ],
  },
  {
    id: 'course-schedule',
    title: 'Course Schedule (Cycle Detection)',
    topic: 'Graphs and topological sort',
    topicGroup: 'Graphs',
    difficulty: 'Advanced',
    summary: 'Decide whether all courses can be completed without a prerequisite cycle.',
    description:
      'You must take numCourses courses labeled from 0 to numCourses - 1. Some courses have prerequisites given as pairs [course, prerequisite], meaning you must finish the prerequisite course before taking the course. Determine whether all courses can be completed. If the prerequisites contain a cycle, no valid order exists and the answer is false. Topological sorting with in-degrees or DFS cycle detection both solve this.',
    inputFormat: 'Line 1: numCourses, the number of courses. Line 2: m, the number of prerequisite pairs. Next m lines: two space-separated integers a and b, meaning course a requires course b first.',
    outputFormat: 'Print true if every course can be completed, otherwise print false. Use lowercase letters.',
    constraints: [
      '1 <= numCourses <= 100,000',
      '0 <= m <= 200,000',
      '0 <= a, b < numCourses',
      'Prerequisite pairs are distinct.',
    ],
    examples: [
      {
        input: '2\n1\n1 0',
        output: 'true',
        explanation: 'Take course 0 first, then course 1, so both courses can be completed.',
      },
      {
        input: '2\n2\n1 0\n0 1',
        output: 'false',
        explanation: 'Course 1 needs course 0 and course 0 needs course 1, creating a cycle.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const numCourses = Number(lines[0])
const m = Number(lines[1])
const prerequisites = lines.slice(2, 2 + m).map((line) => line.split(/\s+/).map(Number))

function canFinish(count, pairs) {
  // TODO: return true when every course can be completed
  return false
}

console.log(canFinish(numCourses, prerequisites) ? 'true' : 'false')
`,
      python: String.raw`import sys


def can_finish(num_courses, prerequisites):
    # TODO: return True when every course can be completed
    return False


def main():
    lines = sys.stdin.read().strip().splitlines()
    num_courses = int(lines[0])
    m = int(lines[1])
    prerequisites = [tuple(map(int, lines[2 + i].split())) for i in range(m)]
    print("true" if can_finish(num_courses, prerequisites) else "false")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int numCourses, m;
    cin >> numCourses >> m;
    vector<vector<int>> prerequisites(m, vector<int>(2));
    for (int i = 0; i < m; i++) cin >> prerequisites[i][0] >> prerequisites[i][1];

    // TODO: print true when every course can be completed, otherwise print false
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static boolean canFinish(int numCourses, int[][] prerequisites) {
        // TODO: return true when every course can be completed
        return false;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int numCourses = Integer.parseInt(reader.readLine().trim());
        int m = Integer.parseInt(reader.readLine().trim());
        int[][] prerequisites = new int[m][2];
        for (int i = 0; i < m; i++) {
            StringTokenizer tokens = new StringTokenizer(reader.readLine());
            prerequisites[i][0] = Integer.parseInt(tokens.nextToken());
            prerequisites[i][1] = Integer.parseInt(tokens.nextToken());
        }
        System.out.println(canFinish(numCourses, prerequisites) ? "true" : "false");
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '2\n1\n1 0\n', expectedOutput: 'true', hidden: false },
      { id: 'sample-2', input: '2\n2\n1 0\n0 1\n', expectedOutput: 'false', hidden: false }
    ],
  },
  {
    id: 'shortest-path-unweighted',
    title: 'Shortest Path in Unweighted Graph',
    topic: 'Graphs (BFS)',
    topicGroup: 'Graphs',
    difficulty: 'Advanced',
    summary: 'Find the fewest edges between two vertices using breadth-first search.',
    description:
      'Given an undirected, unweighted graph with n vertices numbered 0 to n - 1, find the length of the shortest path from a source vertex s to a target vertex t. The length is the number of edges on the path. If t cannot be reached from s, print -1, and if s equals t, the answer is 0.',
    inputFormat: 'Line 1: two space-separated integers n and m, the number of vertices and edges. Next m lines: two space-separated integers u and v describing an undirected edge. The last line: two space-separated integers s and t, the source and target vertices.',
    outputFormat: 'Print the minimum number of edges on a path from s to t, or -1 if no path exists.',
    constraints: [
      '1 <= n <= 100,000',
      '0 <= m <= 200,000',
      '0 <= u, v, s, t < n',
      'Edges are distinct and undirected.',
    ],
    examples: [
      {
        input: '5 4\n0 1\n1 2\n2 3\n3 4\n0 4',
        output: '4',
        explanation: 'The only path is 0 -> 1 -> 2 -> 3 -> 4, which uses 4 edges.',
      },
      {
        input: '4 2\n0 1\n2 3\n0 3',
        output: '-1',
        explanation: 'Vertex 3 is in a different component from vertex 0, so it cannot be reached.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const [n, m] = lines[0].split(/\s+/).map(Number)
const edges = lines.slice(1, 1 + m).map((line) => line.split(/\s+/).map(Number))
const [source, target] = lines[1 + m].split(/\s+/).map(Number)

function shortestPath(vertexCount, edgeList, start, end) {
  // TODO: return the fewest edges from start to end, or -1 when unreachable
  return -1
}

console.log(shortestPath(n, edges, source, target))
`,
      python: String.raw`import sys


def shortest_path(vertex_count, edges, source, target):
    # TODO: return the fewest edges from source to target, or -1 when unreachable
    return -1


def main():
    lines = sys.stdin.read().strip().splitlines()
    n, m = map(int, lines[0].split())
    edges = [tuple(map(int, lines[1 + i].split())) for i in range(m)]
    source, target = map(int, lines[1 + m].split())
    print(shortest_path(n, edges, source, target))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> edges(m);
    for (int i = 0; i < m; i++) cin >> edges[i].first >> edges[i].second;
    int source, target;
    cin >> source >> target;

    // TODO: print the fewest edges from source to target, or -1 when unreachable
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
        int m = Integer.parseInt(header.nextToken());
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            StringTokenizer tokens = new StringTokenizer(reader.readLine());
            edges[i][0] = Integer.parseInt(tokens.nextToken());
            edges[i][1] = Integer.parseInt(tokens.nextToken());
        }
        StringTokenizer ends = new StringTokenizer(reader.readLine());
        int source = Integer.parseInt(ends.nextToken());
        int target = Integer.parseInt(ends.nextToken());

        // TODO: print the fewest edges from source to target, or -1 when unreachable
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '5 4\n0 1\n1 2\n2 3\n3 4\n0 4\n',
        expectedOutput: '4',
        hidden: false,
      },
      {
        id: 'sample-2',
        input: '4 2\n0 1\n2 3\n0 3\n',
        expectedOutput: '-1',
        hidden: false,
      }
    ],
  },
  {
    id: 'subsets',
    title: 'Subsets (Power Set)',
    topic: 'Backtracking',
    topicGroup: 'Backtracking',
    difficulty: 'Advanced',
    summary: 'Generate every subset of a set of distinct integers in a defined order.',
    description:
      'Given n distinct integers, generate every subset of the array, including the empty subset. First print 2^n, the total number of subsets. Then print each subset on its own line. Sort the values inside every subset in ascending order and enumerate subsets by increasing size; subsets of the same size are ordered lexicographically by their value sequences. Print the empty subset as a single hyphen (-) on its own line.',
    inputFormat: 'Line 1: n, the number of distinct integers. Line 2: n space-separated distinct integers.',
    outputFormat: 'Line 1: 2^n, the number of subsets. Each following line: one subset with ascending elements separated by single spaces, or - for the empty subset. Subsets are ordered by increasing size, then lexicographically.',
    constraints: ['1 <= n <= 12', '-10,000 <= numbers[i] <= 10,000', 'All numbers are distinct.'],
    examples: [
      {
        input: '2\n1 2',
        output: '4\n-\n1\n2\n1 2',
        explanation: 'There are 4 subsets: the empty subset, the two singletons, and the full pair.',
      },
      {
        input: '3\n5 1 3',
        output: '8\n-\n1\n3\n5\n1 3\n1 5\n3 5\n1 3 5',
        explanation: 'The values are sorted to 1, 3, 5 before listing subsets by size and then lexicographic order.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const n = Number(lines[0])
const numbers = lines[1].split(/\s+/).map(Number)

function subsets(nums) {
  // TODO: return every subset ordered by size, then lexicographically
  return []
}

console.log(2 ** n)
for (const subset of subsets(numbers)) {
  console.log(subset.length === 0 ? '-' : subset.join(' '))
}
`,
      python: String.raw`import sys


def subsets(nums):
    # TODO: return every subset ordered by size, then lexicographically
    return []


def main():
    lines = sys.stdin.read().strip().splitlines()
    n = int(lines[0])
    nums = sorted(map(int, lines[1].split()))
    print(2 ** n)
    for subset in subsets(nums):
        print(" ".join(map(str, subset)) if subset else "-")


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

    cout << (1 << n) << '\n';
    // TODO: print every subset ordered by size, then lexicographically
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

        System.out.println(1 << n);
        // TODO: print every subset ordered by size, then lexicographically
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '2\n1 2\n',
        expectedOutput: '4\n-\n1\n2\n1 2',
        hidden: false,
      },
      {
        id: 'sample-2',
        input: '3\n5 1 3\n',
        expectedOutput: '8\n-\n1\n3\n5\n1 3\n1 5\n3 5\n1 3 5',
        hidden: false,
      }
    ],
  },
  {
    id: 'n-queens-count',
    title: 'N-Queens Solution Count',
    topic: 'Backtracking',
    topicGroup: 'Backtracking',
    difficulty: 'Advanced',
    summary: 'Count how many ways n queens can be placed on an n x n board.',
    description:
      'The N-Queens puzzle asks you to place n queens on an n x n chessboard so that no two queens attack each other. Queens attack along the same row, column, or diagonal. Given n, count how many distinct ways the queens can be placed.',
    inputFormat: 'A single integer n, the size of the board.',
    outputFormat: 'Print the number of distinct valid placements of n queens.',
    constraints: ['1 <= n <= 12'],
    examples: [
      {
        input: '4',
        output: '2',
        explanation: 'There are two different ways to place four queens on a 4 x 4 board.',
      },
      {
        input: '8',
        output: '92',
        explanation: 'The classic 8 x 8 board has 92 distinct solutions.',
      },
    ],
    starterCode: {
      javascript: String.raw`const value = Number(require('node:fs').readFileSync(0, 'utf8').trim())

function totalNQueens(n) {
  // TODO: return the number of distinct valid placements of n queens
  return 0
}

console.log(totalNQueens(value))
`,
      python: String.raw`import sys


def total_n_queens(n):
    # TODO: return the number of distinct valid placements of n queens
    return 0


def main():
    n = int(sys.stdin.read().strip())
    print(total_n_queens(n))


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

int totalNQueens(int n) {
    // TODO: return the number of distinct valid placements of n queens
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;

    cout << totalNQueens(n) << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;

public class Main {
    static int totalNQueens(int n) {
        // TODO: return the number of distinct valid placements of n queens
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        System.out.println(totalNQueens(n));
    }
}
`,
    },
    tests: [
      { id: 'sample-1', input: '4\n', expectedOutput: '2', hidden: false },
      { id: 'sample-2', input: '8\n', expectedOutput: '92', hidden: false }
    ],
  },
  {
    id: 'median-of-two-sorted-arrays',
    title: 'Median of Two Sorted Arrays',
    topic: 'Binary search',
    topicGroup: 'Binary Search',
    difficulty: 'Advanced',
    summary: 'Find the median of two sorted arrays in logarithmic time.',
    description:
      'Given two sorted arrays of integers, find the median of the two arrays combined. The median is the middle value of the merged sorted data; when the combined length is even, it is the average of the two middle values. Aim for O(log (m + n)) time instead of merging the arrays. Print the answer with exactly one digit after the decimal point.',
    inputFormat: 'Line 1: m, the length of the first array. Line 2: m space-separated integers in non-decreasing order. Line 3: n, the length of the second array. Line 4: n space-separated integers in non-decreasing order.',
    outputFormat: 'Print the median of the combined data with exactly one digit after the decimal point, for example 2.0 or 2.5.',
    constraints: [
      '1 <= m, n <= 100,000',
      '-1,000,000 <= arrays[i] <= 1,000,000',
      'Both arrays are sorted in non-decreasing order.',
    ],
    examples: [
      {
        input: '2\n1 3\n1\n2',
        output: '2.0',
        explanation: 'The combined data is [1, 2, 3]; the middle value is 2, printed as 2.0.',
      },
      {
        input: '2\n1 2\n2\n3 4',
        output: '2.5',
        explanation: 'The combined data is [1, 2, 3, 4]; the two middle values average to 2.5.',
      },
    ],
    starterCode: {
      javascript: String.raw`const lines = require('node:fs').readFileSync(0, 'utf8').trim().split(/\r?\n/)
const m = Number(lines[0])
const first = lines[1].split(/\s+/).map(Number)
const n = Number(lines[2])
const second = lines[3].split(/\s+/).map(Number)

function medianOfTwo(left, right) {
  // TODO: return the median of both arrays combined
  return 0
}

console.log(medianOfTwo(first, second).toFixed(1))
`,
      python: String.raw`import sys


def median_of_two(left, right):
    # TODO: return the median of both arrays combined
    return 0


def main():
    lines = sys.stdin.read().strip().splitlines()
    m = int(lines[0])
    first = list(map(int, lines[1].split()))
    n = int(lines[2])
    second = list(map(int, lines[3].split()))
    print(f"{median_of_two(first, second):.1f}")


if __name__ == "__main__":
    main()
`,
      cpp: String.raw`#include <bits/stdc++.h>
using namespace std;

double medianOfTwo(const vector<long long> &left, const vector<long long> &right) {
    // TODO: return the median of both arrays combined
    return 0.0;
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

    cout << fixed << setprecision(1) << medianOfTwo(first, second) << '\n';
    return 0;
}
`,
      java: String.raw`import java.io.*;
import java.util.*;

public class Main {
    static double medianOfTwo(long[] left, long[] right) {
        // TODO: return the median of both arrays combined
        return 0.0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int m = Integer.parseInt(reader.readLine().trim());
        StringTokenizer leftTokens = new StringTokenizer(reader.readLine());
        long[] left = new long[m];
        for (int i = 0; i < m; i++) left[i] = Long.parseLong(leftTokens.nextToken());
        int n = Integer.parseInt(reader.readLine().trim());
        StringTokenizer rightTokens = new StringTokenizer(reader.readLine());
        long[] right = new long[n];
        for (int i = 0; i < n; i++) right[i] = Long.parseLong(rightTokens.nextToken());

        System.out.println(String.format(Locale.US, "%.1f", medianOfTwo(left, right)));
    }
}
`,
    },
    tests: [
      {
        id: 'sample-1',
        input: '2\n1 3\n1\n2\n',
        expectedOutput: '2.0',
        hidden: false,
      },
      {
        id: 'sample-2',
        input: '2\n1 2\n2\n3 4\n',
        expectedOutput: '2.5',
        hidden: false,
      }
    ],
  },
]
