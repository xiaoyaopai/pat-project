import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('messages')
      .select('*, sender:users!messages_sender_id_fkey(name, avatar)')
      .eq('receiver_id', DEMO_USER_ID)
      .order('created_at', { ascending: false });
    if (error) throw error;

    const messages = (data || []).map((msg) => {
      const sender = msg.sender as any;
      return {
        id: msg.id,
        sender: msg.sender_name || sender?.name || '系统通知',
        content: msg.content,
        time: formatMessageTime(msg.created_at),
        unread: !msg.read,
        type: msg.type,
        avatar: sender?.avatar,
      };
    });

    res.json(messages);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id/read', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { error } = await supabase
      .from('messages')
      .update({ read: true })
      .eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

function formatMessageTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return '昨天';
  return date.toLocaleDateString('zh-CN');
}

export default router;
