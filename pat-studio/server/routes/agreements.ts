import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { applicationId, signatureData, agreed } = req.body;
    const { data, error } = await supabase
      .from('agreements')
      .insert({
        user_id: DEMO_USER_ID,
        application_id: applicationId || null,
        signature_data: signatureData,
        agreed,
      })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
