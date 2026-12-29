import type { CodingTestCase } from '@/lib/coding-challenge-types'

// Hidden test inputs and expected outputs are evaluated only by the server route.
// Never import this module from a client component.
export const HIDDEN_TESTS: Record<string, CodingTestCase[]> = {
  'two-sum': [
    { id: 'hidden-1', input: '2\n3 3\n6\n', expectedOutput: '0 1', hidden: true },
    { id: 'hidden-2', input: '5\n-1 -2 -3 -4 -5\n-8\n', expectedOutput: '2 4', hidden: true },
    { id: 'hidden-3', input: '4\n0 4 3 0\n0\n', expectedOutput: '0 3', hidden: true },
    { id: 'hidden-4', input: '4\n1 5 9 12\n14\n', expectedOutput: '1 2', hidden: true },
  ],
  'reverse-string': [
    { id: 'hidden-1', input: 'racecar\n', expectedOutput: 'racecar', hidden: true },
    { id: 'hidden-2', input: 'abcdef\n', expectedOutput: 'fedcba', hidden: true },
    { id: 'hidden-3', input: 'ZyX123\n', expectedOutput: '321XyZ', hidden: true },
    { id: 'hidden-4', input: 'a\n', expectedOutput: 'a', hidden: true },
  ],
  'palindrome-number': [
    { id: 'hidden-1', input: '10\n', expectedOutput: 'false', hidden: true },
    { id: 'hidden-2', input: '0\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-3', input: '12321\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-4', input: '1001\n', expectedOutput: 'true', hidden: true },
  ],
  'fizzbuzz-sequence': [
    { id: 'hidden-1', input: '1\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-2', input: '3\n', expectedOutput: '1\n2\nFizz', hidden: true },
    { id: 'hidden-3', input: '6\n', expectedOutput: '1\n2\nFizz\n4\nBuzz\nFizz', hidden: true },
    {
        id: 'hidden-4',
        input: '20\n',
        expectedOutput:
          '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz',
        hidden: true,
      },
  ],
  'find-maximum-element': [
    { id: 'hidden-1', input: '1\n-7\n', expectedOutput: '-7', hidden: true },
    { id: 'hidden-2', input: '3\n10 10 10\n', expectedOutput: '10', hidden: true },
    { id: 'hidden-3', input: '4\n0 -100 55 42\n', expectedOutput: '55', hidden: true },
    { id: 'hidden-4', input: '2\n7 3\n', expectedOutput: '7', hidden: true },
  ],
  'count-vowels': [
    { id: 'hidden-1', input: 'AEIOU\n', expectedOutput: '5', hidden: true },
    { id: 'hidden-2', input: 'rhythm\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-3', input: 'aaaAAA\n', expectedOutput: '6', hidden: true },
    { id: 'hidden-4', input: 'Coding in Python 3 is fun!\n', expectedOutput: '6', hidden: true },
  ],
  'factorial-of-n': [
    { id: 'hidden-1', input: '1\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-2', input: '10\n', expectedOutput: '3628800', hidden: true },
    { id: 'hidden-3', input: '13\n', expectedOutput: '6227020800', hidden: true },
    { id: 'hidden-4', input: '20\n', expectedOutput: '2432902008176640000', hidden: true },
  ],
  'fibonacci-number': [
    { id: 'hidden-1', input: '0\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-2', input: '2\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-3', input: '20\n', expectedOutput: '6765', hidden: true },
    { id: 'hidden-4', input: '50\n', expectedOutput: '12586269025', hidden: true },
  ],
  'sum-of-digits': [
    { id: 'hidden-1', input: '9\n', expectedOutput: '9', hidden: true },
    { id: 'hidden-2', input: '999999999\n', expectedOutput: '81', hidden: true },
    { id: 'hidden-3', input: '1000000000\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-4', input: '987654321\n', expectedOutput: '45', hidden: true },
  ],
  'remove-duplicates-from-sorted-array': [
    { id: 'hidden-1', input: '3\n-2 -2 5\n', expectedOutput: '2\n-2 5', hidden: true },
    { id: 'hidden-2', input: '1\n7\n', expectedOutput: '1\n7', hidden: true },
    { id: 'hidden-3', input: '8\n0 0 0 1 1 2 2 2\n', expectedOutput: '3\n0 1 2', hidden: true },
    { id: 'hidden-4', input: '4\n-5 -3 -3 -1\n', expectedOutput: '3\n-5 -3 -1', hidden: true },
  ],
  'binary-search': [
    { id: 'hidden-1', input: '1\n5\n5\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-2', input: '4\n1 3 5 7\n3\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-3', input: '7\n-10 -3 0 2 8 11 20\n2\n', expectedOutput: '3', hidden: true },
    { id: 'hidden-4', input: '3\n1 2 3\n4\n', expectedOutput: '-1', hidden: true },
  ],
  'anagram-check': [
    { id: 'hidden-1', input: 'a\na\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-2', input: 'ab\na\n', expectedOutput: 'false', hidden: true },
    { id: 'hidden-3', input: 'listen\nsilent\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-4', input: 'aabbcc\nabcabc\n', expectedOutput: 'true', hidden: true },
  ],
  'move-zeroes-to-end': [
    { id: 'hidden-1', input: '1\n0\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-2', input: '3\n0 0 0\n', expectedOutput: '0 0 0', hidden: true },
    { id: 'hidden-3', input: '5\n0 0 1 0 2\n', expectedOutput: '1 2 0 0 0', hidden: true },
    { id: 'hidden-4', input: '4\n-1 0 5 0\n', expectedOutput: '-1 5 0 0', hidden: true },
  ],
  'merge-two-sorted-arrays': [
    { id: 'hidden-1', input: '1\n5\n1\n-2\n', expectedOutput: '-2 5', hidden: true },
    { id: 'hidden-2', input: '3\n1 1 2\n2\n2 3\n', expectedOutput: '1 1 2 2 3', hidden: true },
    { id: 'hidden-3', input: '2\n-5 -1\n3\n-3 0 4\n', expectedOutput: '-5 -3 -1 0 4', hidden: true },
    { id: 'hidden-4', input: '1\n0\n1\n0\n', expectedOutput: '0 0', hidden: true },
  ],
  'best-time-to-buy-and-sell-stock': [
    { id: 'hidden-1', input: '2\n1 2\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-2', input: '2\n2 1\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-3', input: '3\n3 3 3\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-4', input: '4\n2 4 1 7\n', expectedOutput: '6', hidden: true },
  ],
  'first-non-repeating-character': [
    { id: 'hidden-1', input: 'z\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-2', input: 'aabb\n', expectedOutput: '-1', hidden: true },
    { id: 'hidden-3', input: 'abcabcx\n', expectedOutput: '6', hidden: true },
    { id: 'hidden-4', input: 'dddccbba\n', expectedOutput: '7', hidden: true },
  ],
  'majority-element': [
    { id: 'hidden-1', input: '1\n1\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-2', input: '3\n5 5 5\n', expectedOutput: '5', hidden: true },
    { id: 'hidden-3', input: '3\n-1 -1 2\n', expectedOutput: '-1', hidden: true },
    { id: 'hidden-4', input: '6\n4 4 4 4 1 2\n', expectedOutput: '4', hidden: true },
  ],
  'rotate-array-by-k-steps': [
    { id: 'hidden-1', input: '4 0\n1 2 3 4\n', expectedOutput: '1 2 3 4', hidden: true },
    { id: 'hidden-2', input: '3 7\n1 2 3\n', expectedOutput: '3 1 2', hidden: true },
    { id: 'hidden-3', input: '1 3\n9\n', expectedOutput: '9', hidden: true },
    { id: 'hidden-4', input: '2 1\n5 8\n', expectedOutput: '8 5', hidden: true },
  ],
  'longest-common-prefix': [
    { id: 'hidden-1', input: '3\ninterview\ninternet\ninternal\n', expectedOutput: 'inter', hidden: true },
    { id: 'hidden-2', input: '1\nsingle\n', expectedOutput: 'single', hidden: true },
    { id: 'hidden-3', input: '3\nsame\nsame\nsame\n', expectedOutput: 'same', hidden: true },
    { id: 'hidden-4', input: '2\na\nb\n', expectedOutput: 'NONE', hidden: true },
  ],
  'valid-parentheses': [
    { id: 'hidden-1', input: '()\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-2', input: '([)]\n', expectedOutput: 'false', hidden: true },
    { id: 'hidden-3', input: '{[]}\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-4', input: '(((\n', expectedOutput: 'false', hidden: true },
  ],
  'maximum-subarray-sum': [
    { id: 'hidden-1', input: '3\n-5 -1 -3\n', expectedOutput: '-1', hidden: true },
    { id: 'hidden-2', input: '5\n5 4 -1 7 8\n', expectedOutput: '23', hidden: true },
    { id: 'hidden-3', input: '2\n-2 -1\n', expectedOutput: '-1', hidden: true },
    { id: 'hidden-4', input: '7\n2 -8 3 -2 4 -10 6\n', expectedOutput: '6', hidden: true },
  ],
  'product-of-array-except-self': [
    { id: 'hidden-1', input: '2\n2 2\n', expectedOutput: '2 2', hidden: true },
    { id: 'hidden-2', input: '3\n0 0 1\n', expectedOutput: '0 0 0', hidden: true },
    { id: 'hidden-3', input: '3\n5 -1 2\n', expectedOutput: '-2 10 -5', hidden: true },
    { id: 'hidden-4', input: '3\n-2 -3 -4\n', expectedOutput: '12 8 6', hidden: true },
  ],
  'group-anagrams': [
    {
        id: 'hidden-1',
        input: '5\nabc cba bac foo oof\n',
        expectedOutput: 'abc bac cba\nfoo oof',
        hidden: true,
      },
    {
        id: 'hidden-2',
        input: '6\nab ba ab cd dc cd\n',
        expectedOutput: 'ab ab ba\ncd cd dc',
        hidden: true,
      },
    { id: 'hidden-3', input: '4\na b c a\n', expectedOutput: 'a a\nb\nc', hidden: true },
    { id: 'hidden-4', input: '3\nzzz zzz abc\n', expectedOutput: 'abc\nzzz zzz', hidden: true },
  ],
  'coin-change': [
    { id: 'hidden-1', input: '0\n1\n1\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-2', input: '6\n3\n1 3 4\n', expectedOutput: '2', hidden: true },
    { id: 'hidden-3', input: '7\n2\n2 4\n', expectedOutput: '-1', hidden: true },
    { id: 'hidden-4', input: '27\n3\n1 3 4\n', expectedOutput: '7', hidden: true },
  ],
  'climbing-stairs-ways': [
    { id: 'hidden-1', input: '1\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-2', input: '4\n', expectedOutput: '5', hidden: true },
    { id: 'hidden-3', input: '10\n', expectedOutput: '89', hidden: true },
    { id: 'hidden-4', input: '45\n', expectedOutput: '1836311903', hidden: true },
  ],
  'kth-largest-element': [
    { id: 'hidden-1', input: '1 1\n7\n', expectedOutput: '7', hidden: true },
    { id: 'hidden-2', input: '4 1\n-1 -5 -2 -8\n', expectedOutput: '-1', hidden: true },
    { id: 'hidden-3', input: '7 7\n9 9 8 8 7 6 5\n', expectedOutput: '5', hidden: true },
    { id: 'hidden-4', input: '5 3\n10 0 -3 4 4\n', expectedOutput: '4', hidden: true },
  ],
  'trapping-rain-water': [
    { id: 'hidden-1', input: '3\n1 2 3\n', expectedOutput: '0', hidden: true },
    { id: 'hidden-2', input: '3\n5 0 5\n', expectedOutput: '5', hidden: true },
    { id: 'hidden-3', input: '3\n2 0 2\n', expectedOutput: '2', hidden: true },
    { id: 'hidden-4', input: '5\n3 0 0 0 3\n', expectedOutput: '9', hidden: true },
  ],
  'merge-overlapping-intervals': [
    { id: 'hidden-1', input: '2\n5 6\n1 2\n', expectedOutput: '1 2\n5 6', hidden: true },
    { id: 'hidden-2', input: '3\n1 10\n2 3\n4 5\n', expectedOutput: '1 10', hidden: true },
    { id: 'hidden-3', input: '1\n7 9\n', expectedOutput: '7 9', hidden: true },
    { id: 'hidden-4', input: '3\n1 2\n3 4\n5 6\n', expectedOutput: '1 2\n3 4\n5 6', hidden: true },
  ],
  'word-break': [
    {
        id: 'hidden-1',
        input: 'catsandog\n5\ncats dog sand and cat\n',
        expectedOutput: 'false',
        hidden: true,
      },
    { id: 'hidden-2', input: 'cars\n3\ncar ca rs\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-3', input: 'aaaaaaa\n2\naaaa aaa\n', expectedOutput: 'true', hidden: true },
    { id: 'hidden-4', input: 'ab\n1\na\n', expectedOutput: 'false', hidden: true },
  ],
  'longest-substring': [
    { id: 'hidden-1', input: 'bbbbb\n', expectedOutput: '1', hidden: true },
    { id: 'hidden-2', input: 'dvdf\n', expectedOutput: '3', hidden: true },
    { id: 'hidden-3', input: 'abba\n', expectedOutput: '2', hidden: true },
    { id: 'hidden-4', input: 'tmmzuxt\n', expectedOutput: '5', hidden: true },
  ],
}
