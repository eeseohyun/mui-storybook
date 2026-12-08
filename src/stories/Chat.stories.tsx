import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatBox, createEchoAdapter } from '@mui/x-chat';

const meta = {
  title: 'MUI X/Chat',
  component: ChatBox,
  parameters: {
    docs: {
      description: {
        component: 'Chat Preview의 Community 컴포넌트입니다. 메시지를 보내면 로컬 어댑터가 응답합니다. [공식 사용 가이드](https://mui.com/x/react-chat/quickstart/)',
      },
    },
  },
} satisfies Meta<typeof ChatBox>;
export default meta;
type Story = StoryObj<typeof meta>;

const adapter = createEchoAdapter();
const inventory = { id: 'inventory', title: 'Inventory' };
const deliveries = { id: 'deliveries', title: 'Deliveries' };

export const Basic: Story = {
  args: { adapter },
  render: (args) => (
    <ChatBox
      {...args}
      initialConversations={[inventory]}
      initialActiveConversationId={inventory.id}
      sx={{ height: 480, border: 1, borderColor: 'divider', borderRadius: 2 }}
    />
  ),
};

export const Conversations: Story = {
  args: { adapter },
  render: (args) => (
    <ChatBox
      {...args}
      initialConversations={[inventory, deliveries]}
      initialActiveConversationId={inventory.id}
      features={{ conversationList: true }}
      sx={{ height: 480, border: 1, borderColor: 'divider', borderRadius: 2 }}
    />
  ),
};
