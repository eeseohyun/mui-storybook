/// <reference types="vite/client" />
import { useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, Paper, Stack, Tab, Tabs, Typography } from '@mui/material';
import { storyNameFromExport, toId } from 'storybook/internal/csf';
import ts from 'typescript';
import originalTheme from '../theme.ts?raw';
import transferList from '../stories/material/TransferList.tsx?raw';
import type { PlaygroundRun } from './protocol';

const sources = import.meta.glob<string>('../stories/**/*.stories.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const storiesByTitle = new Map(
  Object.values(sources).flatMap((code) => {
    const title = code.match(/\btitle\s*:\s*['"]([^'"]+)['"]/)?.[1];
    return title ? [[title, code] as const] : [];
  }),
);

type Files = { story: string; theme: string };
type Props = { id: string; title: string; globals: PlaygroundRun['globals'] };

let runtime: Promise<string> | undefined;
function loadRuntime() {
  runtime ??= fetch('./playground/frame.js')
    .then((response) => {
      if (!response.ok) throw new Error('미리보기를 불러오지 못했습니다.');
      return response.text();
    })
    .catch((error: unknown) => {
      runtime = undefined;
      throw error;
    });
  return runtime;
}

function restore(key: string, fallback: Files): Files {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null') as Partial<Files> | null;
    if (typeof saved?.story === 'string' && typeof saved.theme === 'string') {
      return { story: saved.story, theme: saved.theme };
    }
  } catch {
    // Use the original example when browser storage is unavailable.
  }
  return fallback;
}

function findExport(code: string, title: string, id: string) {
  const source = ts.createSourceFile('Story.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  for (const statement of source.statements) {
    if (
      !ts.isVariableStatement(statement) ||
      !statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
    )
      continue;
    for (const { name } of statement.declarationList.declarations) {
      if (ts.isIdentifier(name) && toId(title, storyNameFromExport(name.text)) === id) return name.text;
    }
  }
  throw new Error('이 스토리의 원본 export를 찾을 수 없습니다.');
}

function compile(source: string, fileName: string) {
  const result = ts.transpileModule(source, {
    fileName,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    reportDiagnostics: true,
  });
  const error = result.diagnostics?.find(({ category }) => category === ts.DiagnosticCategory.Error);
  if (error) {
    const line = error.file?.getLineAndCharacterOfPosition(error.start ?? 0).line ?? 0;
    throw new Error(
      fileName + ':' + (line + 1) + ' ' + ts.flattenDiagnosticMessageText(error.messageText, '\n'),
    );
  }
  return result.outputText;
}

function frameDocument(script: string) {
  const policy =
    "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src https: data: blob:; media-src data: blob:; base-uri 'none'; form-action 'none'";
  return (
    '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="' +
    policy +
    '"></head><body><div id="root"></div><script>' +
    script.replace(/<\/script/gi, '<\\/script') +
    '</script></body></html>'
  );
}

export default function Playground({ id, title, globals }: Props) {
  const original = { story: storiesByTitle.get(title) ?? '', theme: originalTheme };
  const key = 'mui-workbench:playground:' + id;
  const [files, setFiles] = useState(() => restore(key, original));
  const [active, setActive] = useState<keyof Files>('story');
  const [message, setMessage] = useState<{ text: string; error?: boolean }>();
  const [html, setHtml] = useState('');
  const [run, setRun] = useState<PlaygroundRun>();
  const frame = useRef<HTMLIFrameElement>(null);

  function prepare(next: Files) {
    return {
      kind: 'mui-playground-run' as const,
      exportName: findExport(original.story, title, id),
      modules: {
        './story': compile(next.story, 'Story.tsx'),
        './theme': compile(next.theme, 'theme.ts'),
        './TransferList': compile(transferList, 'TransferList.tsx'),
      },
      globals,
    };
  }

  useEffect(() => {
    let current = true;
    loadRuntime()
      .then((script) => {
        if (current) setHtml(frameDocument(script));
      })
      .catch((error: Error) => {
        if (current) setMessage({ text: error.message, error: true });
      });
    return () => {
      current = false;
    };
  }, []);

  const send = () => {
    if (run) frame.current?.contentWindow?.postMessage({ ...run, globals }, '*');
  };

  useEffect(send, [run, globals.mode, globals.compact]);

  function runCode(next: Files) {
    try {
      setRun(prepare(next));
      setMessage(undefined);
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : String(error), error: true });
    }
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(files));
      setMessage({ text: '이 브라우저에 저장했습니다.' });
    } catch {
      setMessage({ text: '브라우저 저장소에 접근할 수 없습니다.', error: true });
    }
  }

  return (
    <Paper variant="outlined" sx={{ mt: 2, overflow: 'hidden' }}>
      <Stack spacing={1.5} sx={{ p: 2 }}>
        <Typography variant="h6" component="h2">
          코드 Playground
        </Typography>
        <Typography variant="body2" color="text.secondary">
          스토리와 테마를 편집한 뒤 실행하세요. 저장한 코드는 같은 브라우저에서 다시 열 수 있습니다.
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Button variant="contained" disabled={!html || !original.story} onClick={() => runCode(files)}>
            코드 실행
          </Button>
          <Button variant="outlined" onClick={save}>
            브라우저에 저장
          </Button>
          <Button
            onClick={() => {
              setFiles(original);
              runCode(original);
            }}
          >
            원본 복원
          </Button>
        </Stack>
        {message && <Alert severity={message.error ? 'error' : 'success'}>{message.text}</Alert>}
      </Stack>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) minmax(0, 1fr)' },
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Tabs
            value={active}
            onChange={(_, value: keyof Files) => setActive(value)}
            aria-label="편집 파일"
          >
            <Tab value="story" label="Story.tsx" />
            <Tab value="theme" label="theme.ts" />
          </Tabs>
          <Box
            component="textarea"
            aria-label={active === 'story' ? 'Story.tsx 코드' : 'theme.ts 코드'}
            spellCheck={false}
            value={files[active]}
            onChange={(event) => setFiles((previous) => ({ ...previous, [active]: event.target.value }))}
            sx={{
              display: 'block',
              width: '100%',
              height: 460,
              resize: 'vertical',
              p: 2,
              border: 0,
              borderTop: 1,
              borderColor: 'divider',
              bgcolor: 'action.hover',
              color: 'text.primary',
              fontFamily: 'monospace',
              fontSize: 13,
              lineHeight: 1.6,
              whiteSpace: 'pre',
              overflow: 'auto',
            }}
          />
        </Box>
        <Box
          sx={{
            minWidth: 0,
            borderLeft: { lg: 1 },
            borderTop: { xs: 1, lg: 0 },
            borderColor: 'divider',
          }}
        >
          <Typography component="h3" variant="subtitle2" sx={{ px: 2, py: 1.5 }}>
            실행 미리보기
          </Typography>
          {html && run ? (
            <Box
              component="iframe"
              ref={frame}
              sandbox="allow-scripts"
              srcDoc={html}
              onLoad={send}
              title="커스텀 코드 미리보기"
              sx={{ display: 'block', width: '100%', height: 540, border: 0 }}
            />
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ px: 2, pb: 3 }}>
              {html ? '코드 실행을 누르면 여기에 결과가 표시됩니다.' : '미리보기 준비 중…'}
            </Typography>
          )}
        </Box>
      </Box>
    </Paper>
  );
}
