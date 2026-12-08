import { useState } from 'react';
import { Button, List, ListItem, Paper, Stack } from '@mui/material';

export function TransferList() {
  const [selected, setSelected] = useState<string[]>([]);
  const items = ['Overview', 'Inventory', 'Activity'];
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      {[false, true].map((included) => (
        <Paper key={String(included)} variant="outlined" sx={{ minWidth: 180 }}>
          <List aria-label={included ? 'Selected' : 'Available'}>
            {items
              .filter((item) => selected.includes(item) === included)
              .map((item) => (
                <ListItem key={item}>
                  <Button
                    onClick={() =>
                      setSelected((previous) =>
                        included ? previous.filter((value) => value !== item) : [...previous, item],
                      )
                    }
                  >
                    {included ? 'Remove' : 'Add'} {item}
                  </Button>
                </ListItem>
              ))}
          </List>
        </Paper>
      ))}
    </Stack>
  );
}
