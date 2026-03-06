import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('applications')
      .select('*, pets(name, breed, age, gender, status, image)')
      .eq('user_id', DEMO_USER_ID)
      .order('created_at', { ascending: false });
    if (error) throw error;

    const applications = (data || []).map((app) => {
      const pet = app.pets as any;
      return {
        id: app.id,
        petName: pet?.name || '',
        petBreed: pet?.breed || '',
        petAge: pet?.age || '',
        petStatus: pet?.status || '',
        petImage: pet?.image || '',
        status: app.status,
        step: app.step,
        name: app.name,
        createdAt: app.created_at,
      };
    });

    res.json(applications);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { petId, name, phone, city, housing, experience } = req.body;
    const { data, error } = await supabase
      .from('applications')
      .insert({
        user_id: DEMO_USER_ID,
        pet_id: petId,
        name,
        phone,
        city,
        housing,
        experience,
        status: '审核中',
        step: 1,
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
