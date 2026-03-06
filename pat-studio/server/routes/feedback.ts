import { Router } from 'express';
import { supabase, DEMO_USER_ID } from '../lib/supabase';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { type, content, contact } = req.body;
    const { data, error } = await supabase
      .from('feedback')
      .insert({ user_id: DEMO_USER_ID, type, content, contact })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
