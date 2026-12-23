import { Shell } from '@/components/shell';
import { redirect } from 'next/navigation';
import { Users, UserCheck, ArrowLeftRight, FileText, Plus, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
export default async function Dashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Hanya akun Admin resmi yang boleh masuk.
   if (
    !user ||
    user.id !== '5b025cce-63ea-4da8-b60b-62bbee7f7766'
  ) {
    redirect('/login/admin');
  }

  const [{count:total},{count:aktif},
