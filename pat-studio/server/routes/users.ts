import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.get('/profile', async (_req, res) => {
  try {
    const supabase = getSupabase();
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', DEMO_USER_ID)
      .single();
    if (error) throw error;

    const { count: followersCount } = await supabase
      .from('follows')
      .select('*', { count: 'exact', head: true })
      .eq('following_id', DEMO_USER_ID);

    const { count: momentsCount } = await supabase
      .from('posts')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', DEMO_USER_ID);

    const { data: userPosts } = await supabase
      .from('posts')
      .select('likes_count')
      .eq('user_id', DEMO_USER_ID);
    const totalLikes = (userPosts || []).reduce((sum, p) => sum + (p.likes_count || 0), 0);

    res.json({
      name: user.name,
      id: user.id.slice(0, 8),
      role: user.role,
      title: user.title,
      avatar: user.avatar,
      stats: {
        likes: totalLikes,
        followers: followersCount || 0,
        moments: momentsCount || 0,
      },
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/follow', async (req, res) => {
  try {
    const supabase = getSupabase();
    const targetId = req.params.id;
    const { data: existing } = await supabase
      .from('follows')
      .select('id')
      .eq('follower_id', DEMO_USER_ID)
      .eq('following_id', targetId)
      .single();

    if (existing) {
      await supabase.from('follows').delete().eq('id', existing.id);
      res.json({ following: false });
    } else {
      await supabase.from('follows').insert({ follower_id: DEMO_USER_ID, following_id: targetId });
      res.json({ following: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
