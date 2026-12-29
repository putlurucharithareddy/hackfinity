'use client'

import { useCallback, useEffect, useMemo, useRef } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { cpp } from '@codemirror/lang-cpp'
import { java } from '@codemirror/lang-java'
import { javascript } from '@codemirror/lang-javascript'
import { python } from '@codemirror/lang-python'
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language'
import { Prec, type Extension } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { tags } from '@lezer/highlight'
import type { CodingLanguageKey } from '@/lib/coding-challenges'

const languageExtensions: Record<CodingLanguageKey, () => Extension> = {
  javascript: () => javascript(),
  python: () => python(),
  cpp: () => cpp(),
  java: () => java(),
}

const indentUnits: Record<CodingLanguageKey, string> = {
  javascript: '  ',
  python: '    ',
  cpp: '    ',
  java: '    ',
}

const editorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: 'var(--code-background)',
      color: 'var(--code-foreground)',
      fontSize: '13px',
    },
    '.cm-scroller': {
      fontFamily: 'var(--font-mono), ui-monospace, SFMono-Regular, monospace',
      lineHeight: '1.65',
    },
    '.cm-content': {
      padding: '16px 0',
      caretColor: 'var(--code-caret)',
    },
    '.cm-line': {
      padding: '0 20px',
    },
    '.cm-gutters': {
      backgroundColor: 'var(--code-gutter-background)',
      color: 'var(--code-gutter-foreground)',
      borderRight: '1px solid var(--border)',
    },
    '.cm-lineNumbers .cm-gutterElement': {
      minWidth: '44px',
      padding: '0 12px 0 16px',
      fontVariantNumeric: 'tabular-nums',
    },
    '.cm-activeLine': {
      backgroundColor: 'var(--code-active-line)',
    },
    '.cm-activeLineGutter': {
      backgroundColor: 'var(--code-active-line)',
      color: 'var(--code-foreground)',
    },
    '&.cm-focused': {
      outline: 'none',
    },
    '.cm-cursor, .cm-dropCursor': {
      borderLeftColor: 'var(--code-caret)',
    },
    '.cm-selectionBackground, .cm-content ::selection': {
      backgroundColor: 'var(--code-selection)',
    },
    '&.cm-focused .cm-selectionBackground': {
      backgroundColor: 'var(--code-selection)',
    },
    '.cm-matchingBracket, &.cm-focused .cm-matchingBracket': {
      backgroundColor: 'var(--code-bracket-match)',
      outline: 'none',
    },
    '.cm-tooltip': {
      backgroundColor: 'var(--popover)',
      color: 'var(--popover-foreground)',
      border: '1px solid var(--border)',
    },
  },
  { dark: true },
)

const codeHighlightStyle = HighlightStyle.define([
  {
    tag: [
      tags.keyword,
      tags.modifier,
      tags.controlKeyword,
      tags.definitionKeyword,
      tags.operatorKeyword,
      tags.moduleKeyword,
    ],
    color: 'var(--code-keyword)',
    fontWeight: '500',
  },
  {
    tag: [tags.string, tags.special(tags.string), tags.regexp, tags.escape, tags.character],
    color: 'var(--code-string)',
  },
  {
    tag: [tags.comment, tags.lineComment, tags.blockComment, tags.docComment],
    color: 'var(--code-comment)',
    fontStyle: 'italic',
  },
  {
    tag: [tags.number, tags.integer, tags.float, tags.bool, tags.null],
    color: 'var(--code-number)',
  },
  {
    tag: [
      tags.function(tags.variableName),
      tags.function(tags.propertyName),
      tags.definition(tags.function(tags.variableName)),
    ],
    color: 'var(--code-function)',
  },
  {
    tag: [tags.typeName, tags.className, tags.namespace, tags.standard(tags.typeName), tags.definition(tags.typeName)],
    color: 'var(--code-type)',
  },
  {
    tag: [
      tags.operator,
      tags.arithmeticOperator,
      tags.logicOperator,
      tags.compareOperator,
      tags.updateOperator,
      tags.controlOperator,
      tags.bitwiseOperator,
      tags.definitionOperator,
      tags.typeOperator,
    ],
    color: 'var(--code-operator)',
  },
  {
    tag: [tags.propertyName, tags.attributeName],
    color: 'var(--code-property)',
  },
  {
    tag: [tags.variableName, tags.definition(tags.variableName), tags.labelName],
    color: 'var(--code-foreground)',
  },
  {
    tag: [tags.punctuation, tags.separator, tags.bracket, tags.paren, tags.brace, tags.squareBracket, tags.angleBracket],
    color: 'var(--code-punctuation)',
  },
  {
    tag: [tags.meta, tags.annotation, tags.processingInstruction, tags.macroName],
    color: 'var(--code-meta)',
  },
  {
    tag: tags.invalid,
    color: 'var(--destructive)',
  },
])

const editorBasicSetup = {
  lineNumbers: true,
  highlightActiveLine: true,
  highlightActiveLineGutter: true,
  highlightSelectionMatches: false,
  foldGutter: false,
  autocompletion: false,
  searchKeymap: false,
  lintKeymap: false,
}

export function CodeEditor({
  code,
  languageKey,
  readOnly,
  label,
  describedBy,
  onChange,
  onRunShortcut,
}: {
  code: string
  languageKey: CodingLanguageKey
  readOnly: boolean
  label: string
  describedBy?: string
  onChange: (value: string) => void
  onRunShortcut: () => void
}) {
  const runShortcut = useRef(onRunShortcut)
  const changeHandler = useRef(onChange)

  useEffect(() => {
    runShortcut.current = onRunShortcut
    changeHandler.current = onChange
  }, [onRunShortcut, onChange])

  const handleChange = useCallback((value: string) => {
    changeHandler.current(value)
  }, [])

  const extensions = useMemo<Extension[]>(() => {
    const attributes: Record<string, string> = {
      spellcheck: 'false',
      autocapitalize: 'off',
      autocorrect: 'off',
      'aria-label': label,
    }
    if (describedBy) attributes['aria-describedby'] = describedBy

    return [
      languageExtensions[languageKey](),
      indentUnit.of(indentUnits[languageKey]),
      EditorView.contentAttributes.of(attributes),
      syntaxHighlighting(codeHighlightStyle),
      Prec.highest(
        keymap.of([
          {
            key: 'Mod-Enter',
            run: (view) => {
              if (view.composing) return false
              runShortcut.current()
              return true
            },
          },
        ]),
      ),
    ]
  }, [languageKey, label, describedBy])

  return (
    <CodeMirror
      value={code}
      theme={editorTheme}
      extensions={extensions}
      editable={!readOnly}
      indentWithTab
      onChange={handleChange}
      basicSetup={editorBasicSetup}
      minHeight="20rem"
      maxHeight="34rem"
      className="coding-editor"
    />
  )
}
