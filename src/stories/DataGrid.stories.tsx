import { useEffect, useState } from 'react';
import {
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Alert, Box, Button, Chip, Stack, Typography } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import {
  DataGrid,
  GridEditInputCell,
  GRID_CHECKBOX_SELECTION_FIELD,
  Toolbar,
  ToolbarButton,
  FilterPanelTrigger,
  ColumnsPanelTrigger,
  ExportCsv,
  useGridApiRef,
  type DataGridProps,
  type GridColDef,
  type GridColumnVisibilityModel,
  type GridFilterModel,
  type GridPaginationModel,
  type GridSortModel,
} from '@mui/x-data-grid';

const meta = {
  title: 'MUI X/Data Grid',
  component: DataGrid,
  argTypes: {
    density: { control: 'radio', options: ['compact', 'standard', 'comfortable'] },
    checkboxSelection: { control: 'boolean' },
    showToolbar: { control: 'boolean' },
    disableColumnMenu: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component: [
          '재고 예제로 Data Grid를 시작하고, 정렬·필터 같은 상태를 앱에서 제어하는 방법을 익힙니다.',
          '**시작하기** · [설치와 기본 사용법](https://mui.com/x/react-data-grid/quickstart/) · [컴포넌트 API](https://mui.com/x/api/data-grid/data-grid/)',
          '**데이터 다루기** · [필터](https://mui.com/x/react-data-grid/filtering/) · [편집](https://mui.com/x/react-data-grid/editing/) · [페이지네이션](https://mui.com/x/react-data-grid/pagination/)',
          '**기능 확인** · [Community / Pro / Premium 라이선스](https://mui.com/x/introduction/licensing/) · [공식 기능 비교](https://mui.com/pricing/)',
        ].join('\n\n'),
      },
    },
  },
} satisfies Meta<typeof DataGrid>;
export default meta;
type Story = StoryObj<DataGridProps<InventoryRow>>;

type InventoryRow = {
  id: number;
  product: string;
  category: string;
  stock: number;
  price: number;
  status: string;
};

const plans = [
  {
    name: 'Community',
    packageName: '@mui/x-data-grid',
    component: 'DataGrid',
    features: '단일 정렬·필터, 체크박스 선택, 셀 편집, 열 그룹, 페이지네이션, CSV',
    availability: '이 Storybook에서 실행 가능',
  },
  {
    name: 'Pro',
    packageName: '@mui/x-data-grid-pro',
    component: 'DataGridPro',
    features: '다중 정렬·필터, 열 고정, 열·행 순서 변경, 트리 데이터',
    availability: 'Community 포함 · 상용 라이선스',
  },
  {
    name: 'Premium',
    packageName: '@mui/x-data-grid-premium',
    component: 'DataGridPremium',
    features: '행 그룹화, 집계, 피벗, Excel 내보내기',
    availability: 'Pro 포함 · 상용 라이선스',
  },
];

export const Editions: Story = {
  name: 'Community / Pro / Premium',
  render: () => (
    <Stack spacing={2}>
      <Typography variant="h5" component="h2">
        Data Grid 에디션 비교
      </Typography>
      <Typography color="text.secondary">
        기능을 사용하기 위한 최소 에디션입니다. 이 카탈로그의 그리드 예제는 Community로 실행됩니다.
      </Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table aria-label="Data Grid 에디션별 기능" sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>에디션</TableCell>
              <TableCell>패키지</TableCell>
              <TableCell>대표 기능</TableCell>
              <TableCell>사용 조건</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {plans.map((plan) => (
              <TableRow key={plan.name}>
                <TableCell component="th" scope="row">
                  <Chip label={plan.name} size="small" variant="outlined" />
                </TableCell>
                <TableCell>
                  <code>{plan.packageName}</code>
                  <br />
                  {plan.component}
                </TableCell>
                <TableCell>{plan.features}</TableCell>
                <TableCell>{plan.availability}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Stack direction="row" spacing={2}>
        <Link href="https://mui.com/x/react-data-grid/" target="_blank" rel="noreferrer">
          공식 예제
        </Link>
        <Link href="https://mui.com/pricing/" target="_blank" rel="noreferrer">
          전체 기능 비교
        </Link>
      </Stack>
    </Stack>
  ),
};

const products = ['Notebook', 'Desk lamp', 'Monitor', 'Keyboard', 'Mouse', 'USB hub'];
const categories = ['Office', 'Lighting', 'Electronics', 'Electronics', 'Electronics', 'Accessories'];
const rows: InventoryRow[] = Array.from({ length: 48 }, (_, index) => ({
  id: index + 1,
  product: products[index % products.length] + ' ' + (Math.floor(index / products.length) + 1),
  category: categories[index % categories.length],
  stock: (index * 7) % 95,
  price: 8 + ((index * 13) % 120),
  status: index % 4 === 0 ? 'Low stock' : 'Available',
}));

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const columns: GridColDef<InventoryRow>[] = [
  { field: 'id', headerName: 'ID', width: 65 },
  { field: 'product', headerName: 'Product', minWidth: 155, flex: 1 },
  { field: 'category', headerName: 'Category', minWidth: 125, flex: 1 },
  { field: 'stock', headerName: 'Stock', type: 'number', width: 90 },
  {
    field: 'price',
    headerName: 'Unit price',
    type: 'number',
    width: 110,
    valueFormatter: (value: number) => currency.format(value),
  },
  {
    field: 'status',
    headerName: 'Status',
    type: 'singleSelect',
    valueOptions: ['Available', 'Low stock'],
    width: 132,
    renderCell: ({ row }) => (
      <Chip
        size="small"
        label={row.status}
        color={row.status === 'Available' ? 'success' : 'warning'}
        variant="outlined"
        sx={{ color: 'text.primary' }}
      />
    ),
  },
];

const initialState = { pagination: { paginationModel: { page: 0, pageSize: 10 } } };
const columnGroupingModel = [
  { groupId: 'Selection', children: [{ field: GRID_CHECKBOX_SELECTION_FIELD }] },
  { groupId: 'Item details', children: [{ field: 'id' }, { field: 'product' }, { field: 'category' }] },
  { groupId: 'Inventory', children: [{ field: 'stock' }, { field: 'price' }, { field: 'status' }] },
];

function InventoryGrid(props: Partial<DataGridProps<InventoryRow>>) {
  return (
    <Box sx={{ height: 480, width: '100%', minWidth: 0 }}>
      {props.loading && (
        <Box component="span" role="status" sx={visuallyHidden}>
          Loading inventory
        </Box>
      )}
      <DataGrid
        aria-label="Inventory"
        rows={rows}
        columns={columns}
        pageSizeOptions={[5, 10, 25]}
        initialState={initialState}
        {...props}
        slotProps={{
          ...props.slotProps,
          loadingOverlay: {
            variant: 'skeleton',
            noRowsVariant: 'skeleton',
            ...props.slotProps?.loadingOverlay,
          },
        }}
      />
    </Box>
  );
}

export const Basic: Story = {
  args: {
    showToolbar: true,
    checkboxSelection: true,
    disableColumnMenu: false,
    loading: false,
    onSortModelChange: fn(),
    onFilterModelChange: fn(),
    onPaginationModelChange: fn(),
    onRowSelectionModelChange: fn(),
    onColumnVisibilityModelChange: fn(),
  },
  render: (args) => <InventoryGrid {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const column = canvas.getByRole('columnheader', { name: 'Product' });
    await userEvent.click(column);
    await expect(column).toHaveAttribute('aria-sort', 'ascending');
    await expect(args.onSortModelChange).toHaveBeenLastCalledWith(
      [{ field: 'product', sort: 'asc' }],
      expect.anything(),
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          '열 헤더를 클릭해 정렬하고 툴바에서 검색, 필터링, 열 표시 여부, CSV 내보내기를 체험합니다. Controls에서 밀도와 선택 기능을 바꿀 수 있습니다.',
      },
      source: {
        code: `import { DataGrid, type GridColDef } from '@mui/x-data-grid';

const rows = [
  { id: 1, product: 'Notebook', stock: 12 },
  { id: 2, product: 'Desk lamp', stock: 8 },
];

const columns: GridColDef[] = [
  { field: 'product', headerName: 'Product', flex: 1 },
  { field: 'stock', headerName: 'Stock', type: 'number' },
];

export default function Inventory() {
  return (
    <div style={{ height: 400, width: '100%' }}>
      <DataGrid rows={rows} columns={columns} showToolbar checkboxSelection />
    </div>
  );
}`,
        language: 'tsx',
      },
    },
  },
};

export const SortingAndFiltering: Story = {
  render: () => (
    <InventoryGrid
      showToolbar
      initialState={{
        ...initialState,
        sorting: { sortModel: [{ field: 'stock', sort: 'asc' }] },
        filter: { filterModel: { items: [{ field: 'status', operator: 'is', value: 'Available' }] } },
      }}
    />
  ),
};

function ControlledGrid({
  onFilterModelChange,
  onSortModelChange,
  onColumnVisibilityModelChange,
  ...appearance
}: Partial<DataGridProps<InventoryRow>>) {
  const apiRef = useGridApiRef();
  const [filterModel, setFilterModel] = useState<GridFilterModel>({ items: [] });
  const [sortModel, setSortModel] = useState<GridSortModel>([]);
  const [columnVisibilityModel, setColumnVisibilityModel] = useState<GridColumnVisibilityModel>({});

  return (
    <Stack spacing={2}>
      <Stack direction="row" flexWrap="wrap" spacing={1} useFlexGap>
        <Button
          variant="outlined"
          onClick={() =>
            apiRef.current?.setFilterModel({
              items: [{ field: 'status', operator: 'is', value: 'Low stock' }],
            })
          }
        >
          Low stock only
        </Button>
        <Button
          variant="outlined"
          onClick={() => apiRef.current?.setSortModel([{ field: 'price', sort: 'desc' }])}
        >
          Highest price first
        </Button>
        <Button
          onClick={() => {
            apiRef.current?.setFilterModel({ items: [] });
            apiRef.current?.setSortModel([]);
            apiRef.current?.setColumnVisibilityModel({});
          }}
        >
          Reset view
        </Button>
      </Stack>
      <InventoryGrid
        {...appearance}
        apiRef={apiRef}
        showToolbar
        filterModel={filterModel}
        onFilterModelChange={(model, details) => {
          setFilterModel(model);
          onFilterModelChange?.(model, details);
        }}
        sortModel={sortModel}
        onSortModelChange={(model, details) => {
          setSortModel(model);
          onSortModelChange?.(model, details);
        }}
        columnVisibilityModel={columnVisibilityModel}
        onColumnVisibilityModelChange={(model, details) => {
          setColumnVisibilityModel(model);
          onColumnVisibilityModelChange?.(model, details);
        }}
      />
    </Stack>
  );
}

export const ControlledModels: Story = {
  args: {
    checkboxSelection: false,
    onFilterModelChange: fn(),
    onSortModelChange: fn(),
    onColumnVisibilityModelChange: fn(),
  },
  render: (args) => <ControlledGrid {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Low stock only' }));
    await expect(canvas.queryByRole('gridcell', { name: 'Available' })).not.toBeInTheDocument();
    await expect(args.onFilterModelChange).toHaveBeenLastCalledWith(
      { items: [{ field: 'status', operator: 'is', value: 'Low stock' }] },
      expect.anything(),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Reset view' }));
    await expect(canvas.getAllByRole('gridcell', { name: 'Available' })[0]).toBeVisible();
  },
  parameters: {
    docs: {
      description: {
        story:
          '버튼과 그리드 툴바가 같은 정렬·필터·열 표시 상태를 사용합니다. Reset view로 세 설정을 초기화합니다.',
      },
    },
  },
};

function LoadErrorDemo() {
  const [status, setStatus] = useState<'error' | 'loading' | 'ready'>('error');

  useEffect(() => {
    if (status !== 'loading') return;
    const timer = setTimeout(() => setStatus('ready'), 450);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <Stack spacing={2}>
      {status === 'error' && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" onClick={() => setStatus('loading')}>
              Retry
            </Button>
          }
        >
          Unable to load inventory
        </Alert>
      )}
      <InventoryGrid rows={status === 'ready' ? rows : []} loading={status === 'loading'} />
    </Stack>
  );
}

export const LoadError: Story = {
  render: () => <LoadErrorDemo />,
  parameters: {
    docs: {
      description: {
        story:
          '데이터 요청 실패를 알리고 Retry를 누르면 로딩 표시 후 데이터를 표시합니다. 요청은 로컬에서 모의합니다.',
      },
    },
  },
};

const editableColumns: GridColDef<InventoryRow>[] = columns.map((column) => {
  if (column.field === 'status') return { ...column, editable: true };
  if (!['product', 'stock', 'price'].includes(column.field)) return column;
  return {
    ...column,
    editable: true,
    renderEditCell: (params) => (
      <GridEditInputCell
        {...params}
        slotProps={{ root: { slotProps: { htmlInput: { 'aria-label': column.headerName } } } }}
      />
    ),
  };
});

function EditingDemo({
  density,
  processRowUpdate,
  onRowSelectionModelChange,
}: Partial<DataGridProps<InventoryRow>>) {
  const [items, setItems] = useState(rows);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<DataGridProps<InventoryRow>['rowSelectionModel']>({
    type: 'include',
    ids: new Set(),
  });
  const [nextId, setNextId] = useState(rows.length + 1);
  return (
    <Stack spacing={2}>
      <Typography variant="body2" color="text.secondary">
        상품명, 재고, 가격, 상태 셀을 더블 클릭해 수정하세요. Enter로 저장하고 Esc로 취소합니다.
      </Typography>
      <Stack direction="row" spacing={1}>
        <Button
          variant="contained"
          onClick={() => {
            setItems((previous) => [
              {
                id: nextId,
                product: 'New item',
                category: 'Office',
                stock: 0,
                price: 0,
                status: 'Low stock',
              },
              ...previous,
            ]);
            setNextId(nextId + 1);
          }}
        >
          Add row
        </Button>
        <Button
          disabled={!selected?.ids.size}
          onClick={() => {
            setItems((previous) => previous.filter((item) => !selected?.ids.has(item.id)));
            setSelected({ type: 'include', ids: new Set() });
          }}
        >
          Delete selected
        </Button>
      </Stack>
      {error && (
        <Alert severity="error" onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      <InventoryGrid
        density={density}
        rows={items}
        columns={editableColumns}
        columnGroupingModel={columnGroupingModel}
        checkboxSelection
        disableRowSelectionExcludeModel
        disableRowSelectionOnClick
        rowSelectionModel={selected}
        onRowSelectionModelChange={(model, details) => {
          setSelected(model);
          onRowSelectionModelChange?.(model, details);
        }}
        processRowUpdate={async (row, previousRow, context) => {
          if (
            !row.product.trim() ||
            row.stock == null ||
            row.price == null ||
            !Number.isInteger(row.stock) ||
            row.stock < 0 ||
            !Number.isFinite(row.price) ||
            row.price < 0
          ) {
            throw new Error(
              '상품명을 입력하고 재고는 0 이상의 정수, 가격은 0 이상의 숫자로 입력하세요.',
            );
          }
          const updated = processRowUpdate ? await processRowUpdate(row, previousRow, context) : row;
          setItems((previous) => previous.map((item) => (item.id === row.id ? updated : item)));
          setError('');
          return updated;
        }}
        onProcessRowUpdateError={(reason: Error) => setError(reason.message)}
      />
    </Stack>
  );
}

export const EditableGroupedHeaders: Story = {
  args: { processRowUpdate: fn((row: InventoryRow) => row), onRowSelectionModelChange: fn() },
  render: (args) => <EditingDemo {...args} />,
  parameters: { controls: { include: ['density'] } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Add row' }));
    await userEvent.dblClick(await canvas.findByRole('gridcell', { name: 'New item' }));
    const input = await canvas.findByRole('textbox');
    await userEvent.clear(input);
    await userEvent.keyboard('Updated product{Enter}');
    await expect(await canvas.findByRole('gridcell', { name: 'Updated product' })).toBeVisible();
    await expect(args.processRowUpdate).toHaveBeenLastCalledWith(
      expect.objectContaining({ product: 'Updated product' }),
      expect.anything(),
      expect.anything(),
    );
  },
};

function ServerPaginationDemo({
  density,
  onPaginationModelChange,
}: Partial<DataGridProps<InventoryRow>>) {
  const [model, setModel] = useState<GridPaginationModel>({ page: 0, pageSize: 10 });
  const [result, setResult] = useState<{ model: GridPaginationModel; rows: InventoryRow[] }>();
  useEffect(() => {
    const timer = setTimeout(() => {
      const start = model.page * model.pageSize;
      setResult({ model, rows: rows.slice(start, start + model.pageSize) });
    }, 350);
    return () => clearTimeout(timer);
  }, [model]);
  const loading = result?.model !== model;
  return (
    <InventoryGrid
      density={density}
      rows={loading ? [] : result.rows}
      rowCount={rows.length}
      paginationMode="server"
      paginationModel={model}
      onPaginationModelChange={(next, details) => {
        setModel(next);
        onPaginationModelChange?.(next, details);
      }}
      loading={loading}
      disableColumnSorting
      disableColumnFilter
    />
  );
}

export const ServerPagination: Story = {
  args: { onPaginationModelChange: fn() },
  render: (args) => <ServerPaginationDemo {...args} />,
  parameters: {
    controls: { include: ['density'] },
    docs: {
      description: {
        story:
          '350ms 지연을 주는 로컬 데이터로 서버 요청을 모의합니다. 페이지나 페이지 크기가 바뀌면 해당 구간만 그리드에 전달합니다.',
      },
    },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole('gridcell', { name: 'Notebook 1' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Go to next page' }));
    await expect(await canvas.findByRole('gridcell', { name: 'Mouse 2' })).toBeVisible();
    await expect(args.onPaginationModelChange).toHaveBeenLastCalledWith(
      { page: 1, pageSize: 10 },
      expect.anything(),
    );
  },
};

function InventoryToolbar() {
  return (
    <Toolbar aria-label="Inventory tools">
      <ColumnsPanelTrigger render={<ToolbarButton />}>Columns</ColumnsPanelTrigger>
      <FilterPanelTrigger render={<ToolbarButton />}>Filters</FilterPanelTrigger>
      <ExportCsv render={<ToolbarButton />}>CSV</ExportCsv>
    </Toolbar>
  );
}

export const CustomToolbar: Story = {
  render: () => <InventoryGrid showToolbar slots={{ toolbar: InventoryToolbar }} />,
};

function EmptyInventory() {
  return (
    <Stack height="100%" alignItems="center" justifyContent="center">
      <Typography color="text.secondary">No inventory items</Typography>
    </Stack>
  );
}

export const EmptyState: Story = {
  render: () => <InventoryGrid rows={[]} slots={{ noRowsOverlay: EmptyInventory }} />,
};

export const LoadingState: Story = {
  render: () => (
    <InventoryGrid rows={[]} loading slotProps={{ loadingOverlay: { noRowsVariant: 'skeleton' } }} />
  ),
};

const largeInventory = Array.from({ length: 5000 }, (_, index) => ({
  ...rows[index % rows.length],
  id: index + 1,
}));

export const Virtualization: Story = {
  render: () => (
    <InventoryGrid
      rows={largeInventory}
      density="compact"
      pageSizeOptions={[25, 50, 100]}
      initialState={{ pagination: { paginationModel: { page: 0, pageSize: 100 } } }}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: '5,000개 행을 페이지당 100개로 보고, 스크롤하면서 행 가상화 동작을 확인합니다.',
      },
    },
  },
};
