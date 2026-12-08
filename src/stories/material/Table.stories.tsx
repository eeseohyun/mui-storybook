import type { Meta, StoryObj } from '@storybook/react-vite';
import * as M from '@mui/material';

const meta = {
  title: 'Data Display/Table',
  component: M.Table,
  parameters: {
    docs: {
      description: { component: '[Table 사용 가이드](https://mui.com/material-ui/react-table/)' },
    },
  },
} satisfies Meta;
export default meta;

export const Basic: StoryObj = {
  render: () => (
    <M.Table size="small" aria-label="Inventory">
      <M.TableHead>
        <M.TableRow>
          <M.TableCell>Item</M.TableCell>
          <M.TableCell align="right">Stock</M.TableCell>
        </M.TableRow>
      </M.TableHead>
      <M.TableBody>
        <M.TableRow>
          <M.TableCell component="th" scope="row">
            Notebook
          </M.TableCell>
          <M.TableCell align="right">12</M.TableCell>
        </M.TableRow>
      </M.TableBody>
    </M.Table>
  ),
};
