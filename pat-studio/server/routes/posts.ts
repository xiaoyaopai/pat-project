import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const supabase = getSupabase();
    const { data: posts, error } = await supabase
      .from('posts')
      .select('*, users!posts_user_id_fkey(name, avatar)')
      .order('created_at', { ascending: false });
    if (error) throw error;

    const postsWithImages = await Promise.all(
      (posts || []).map(async (post) => {
        const { data: images } = await supabase
          .from('post_images')
          .select('url')
          .eq('post_id', post.id)
          .order('sort_order');

        const user = post.users as any;
        return {
          id: post.id,
          author: user?.name || 'Unknown',
          avatar: user?.avatar || '',
          time: formatTimeAgo(post.created_at),
          location: post.location,
          content: post.content,
          images: images?.map((i) => i.url) || [],
          likes: post.likes_count,
          comments: post.comments_count,
        };
      })
    );

    res.json(postsWithImages);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { content, location, images } = req.body;
    const { data: post, error } = await supabase
      .from('posts')
      .insert({ user_id: DEMO_USER_ID, content, location })
      .select()
      .single();
    if (error) throw error;

    if (images?.length) {
      const imageRows = images.map((url: string, idx: number) => ({
        post_id: post.id,
        url,
        sort_order: idx,
      }));
      await supabase.from('post_images').insert(imageRows);
    }

    res.status(201).json(post);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/like', async (req, res) => {
  try {
    const supabase = getSupabase();
    const postId = req.params.id;
    const { data: existing } = await supabase
      .from('post_likes')
      .select('id')
      .eq('post_id', postId)
      .eq('user_id', DEMO_USER_ID)
      .single();

    if (existing) {
      await supabase.from('post_likes').delete().eq('id', existing.id);
      const { data: post } = await supabase.from('posts').select('likes_count').eq('id', postId).single();
      if (post) {
        await supabase.from('posts').update({ likes_count: Math.max(0, post.likes_count - 1) }).eq('id', postId);
      }
      res.json({ liked: false });
    } else {
      await supabase.from('post_likes').insert({ post_id: postId, user_id: DEMO_USER_ID });
      const { data: post } = await supabase.from('posts').select('likes_count').eq('id', postId).single();
      if (post) {
        await supabase.from('posts').update({ likes_count: post.likes_count + 1 }).eq('id', postId);
      }
      res.json({ liked: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

function formatTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return '刚刚';
  if (diffMins < 60) return `${diffMins}分钟前`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}小时前`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return '昨天';
  if (diffDays < 7) return `${diffDays}天前`;
  return date.toLocaleDateString('zh-CN');
}

export default router;
