import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('my_pets')
      .select('*')
      .eq('user_id', DEMO_USER_ID)
      .order('created_at', { ascending: false });
    if (error) throw error;

    const pets = (data || []).map((pet) => ({
      id: pet.id,
      name: pet.name,
      breed: pet.breed,
      date: pet.adoption_date,
      status: pet.health_status,
      image: pet.image,
    }));

    res.json(pets);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { name, breed, adoptionDate, healthStatus, image } = req.body;
    const { data, error } = await supabase
      .from('my_pets')
      .insert({
        user_id: DEMO_USER_ID,
        name,
        breed,
        adoption_date: adoptionDate,
        health_status: healthStatus,
        image,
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
