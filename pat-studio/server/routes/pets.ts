import { Router } from 'express';
import { getSupabase, DEMO_USER_ID } from '../lib/supabase.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { search, status } = req.query;
    let query = supabase.from('pets').select('*').order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status as string);
    }
    if (search) {
      const s = search as string;
      query = query.or(`name.ilike.%${s}%,breed.ilike.%${s}%,location.ilike.%${s}%`);
    }

    const { data, error } = await query;
    if (error) throw error;
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const supabase = getSupabase();
    const { data: pet, error } = await supabase
      .from('pets')
      .select('*')
      .eq('id', req.params.id)
      .single();
    if (error) throw error;

    const { data: images } = await supabase
      .from('pet_images')
      .select('*')
      .eq('pet_id', req.params.id)
      .order('sort_order');

    const { data: requirements } = await supabase
      .from('pet_requirements')
      .select('*')
      .eq('pet_id', req.params.id);

    res.json({
      ...pet,
      images: images?.map((img) => img.url) || [],
      requirements: requirements?.map((r) => ({ title: r.title, desc: r.description, icon: r.icon })) || [],
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
