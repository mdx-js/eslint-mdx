import { Linter, type Rule } from 'eslint'
import { createRemarkProcessor } from 'eslint-plugin-mdx'

const linter = new Linter({ configType: 'flat' })

const processor = createRemarkProcessor({
  lintCodeBlocks: true,
})

const multiLineRule: Rule.RuleModule = {
  meta: {
    type: 'problem',
  },
  create(context) {
    return {
      Program() {
        context.report({
          loc: {
            start: { line: 1, column: 0 },
            end: { line: 2, column: 5 },
          },
          message: 'multiline span',
        })
      },
    }
  },
}

const formatMessages = (messages: Linter.LintMessage[]) =>
  messages.map(
    ({ line, column, endLine, endColumn, message }) =>
      `${line}:${column}-${endLine}:${endColumn} ${message}`,
  )

describe('markdown processor endColumn adjustment', () => {
  it('shifts endColumn by the line indentation in an indented fenced code block', () => {
    const messages = linter.verify(
      '- item\n\n    ```js\n    const x = 1\n    ```\n',
      [
        {
          files: ['**/*.md'],
          processor,
        },
        {
          files: ['**/*.md/*.js'],
          rules: {
            'no-unused-vars': 'error',
          },
        },
      ],
      { filename: 'a.md' },
    )

    expect(formatMessages(messages)).toEqual([
      "4:11-4:12 'x' is assigned a value but never used.",
    ])
  })

  it('shifts endColumn by the end line indentation on multi-line spans', () => {
    const messages = linter.verify(
      '- item\n\n    ```js\n    const a =\n  1 + 2\n    ```\n',
      [
        {
          files: ['**/*.md'],
          processor,
        },
        {
          files: ['**/*.md/*.js'],
          plugins: {
            test: {
              rules: {
                multiline: multiLineRule,
              },
            },
          },
          rules: {
            'test/multiline': 'error',
          },
        },
      ],
      { filename: 'b.md' },
    )

    expect(formatMessages(messages)).toEqual(['4:5-5:8 multiline span'])
  })

  it('keeps endColumn unchanged in an unindented fenced code block', () => {
    const messages = linter.verify(
      '```js\nconst x = 1\n```\n',
      [
        {
          files: ['**/*.md'],
          processor,
        },
        {
          files: ['**/*.md/*.js'],
          rules: {
            'no-unused-vars': 'error',
          },
        },
      ],
      { filename: 'c.md' },
    )

    expect(formatMessages(messages)).toEqual([
      "2:7-2:8 'x' is assigned a value but never used.",
    ])
  })
})
