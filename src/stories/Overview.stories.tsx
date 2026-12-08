import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';

const meta = { title: 'Overview/Start Here', tags: ['!autodocs'] } satisfies Meta;
export default meta;

const gridLinks = [
  { label: '기본 사용법', description: '정렬, 검색, 행 선택을 체험합니다.', id: 'basic' },
  {
    label: '편집과 다중 헤더',
    description: '값을 검증하고 행을 추가하거나 삭제합니다.',
    id: 'editable-grouped-headers',
  },
  {
    label: '서버 페이지네이션',
    description: '페이지별 데이터 요청과 로딩 상태를 확인합니다.',
    id: 'server-pagination',
  },
];

export const Welcome: StoryObj = {
  render: () => (
    <Container maxWidth="lg" component="main" disableGutters>
      <Stack spacing={5}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', pb: 4, pt: { xs: 2, md: 5 } }}>
          <Typography color="primary" fontWeight={700} sx={{ mb: 1 }}>
            MUI Workbench
          </Typography>
          <Typography
            variant="h3"
            component="h1"
            fontWeight={750}
            sx={{ mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}
          >
            Material UI 컴포넌트 가이드
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 620, mb: 3 }}>
            컴포넌트별 Docs에서 사용법과 코드를 확인하고, Canvas에서 예제를 직접 조작할 수 있습니다.
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Button variant="contained" href="./?path=/docs/mui-x-data-grid--docs" target="_top">
              Data Grid 문서
            </Button>
            <Button variant="outlined" href="./?path=/story/mui-x-data-grid--editions" target="_top">
              에디션 비교
            </Button>
          </Stack>
        </Box>
        <Stack spacing={2} component="section" aria-labelledby="grid-examples">
          <Typography id="grid-examples" variant="h5" component="h2" fontWeight={700}>
            Data Grid 예제
          </Typography>
          <Box
            sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}
          >
            {gridLinks.map(({ label, description, id }) => (
              <Card key={id} variant="outlined">
                <CardContent>
                  <Typography variant="h6" component="h3">
                    {label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2 }}>
                    {description}
                  </Typography>
                  <Button
                    href={'./?path=/story/mui-x-data-grid--' + id}
                    target="_top"
                    aria-label={label + ' 예제 열기'}
                  >
                    예제 열기
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Stack>
      </Stack>
    </Container>
  ),
};
