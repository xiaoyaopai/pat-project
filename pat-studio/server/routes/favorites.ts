import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('favorites')
      .select('*, pets(id, name, breed, age, gender, location, image, status)')
      .eq('user_id', DEMO_USER_ID)
      .order('created_at', { ascending: false });
    if (error) throw error;

    const favorites = (data || []).map((fav) => {
      const pet = fav.pets as any;
      return {
        favoriteId: fav.id,
        id: pet?.id,
        name: pet?.name,
        breed: pet?.breed,
        age: pet?.age,
        gender: pet?.gender,
        location: pet?.location,
        image: pet?.image,
        status: pet?.status,
      };
    });

    res.json(favorites);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { petId } = req.body;
    const { data: existing } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', DEMO_USER_ID)
      .eq('pet_id', petId)
      .single();

    if (existing) {
      return res.json({ alreadyFavorited: true });
    }

    const { data, error } = await supabase
      .from('favorites')
      .insert({ user_id: DEMO_USER_ID, pet_id: petId })
      .select()
      .single();
    if (error) throw error;
    res.status(201).json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:petId', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', DEMO_USER_ID)
      .eq('pet_id', req.params.petId);
    if (error) throw error;
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/check/:petId', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { data } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', DEMO_USER_ID)
      .eq('pet_id', req.params.petId)
      .single();
    res.json({ isFavorited: !!data });
  } catch {
    res.json({ isFavorited: false });
  }
});

export default router;
