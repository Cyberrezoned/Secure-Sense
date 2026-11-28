'use client';

import { useEffect } from 'react';
import { emptyProgress, mergeProgress, normalise, readProgress, subscribeProgress, writeProgress } from '@/lib/learn/progress';
import { getSupabase } from '@/lib/learn/supabase';

/** While someone is signed in, keep their account and this browser in step. */
export function ProgressSync() {
  useEffect(() => {
    const loading = getSupabase();
    if (!loading) return;
    let active = true;
    let userId: string | null = null;
    let timer: number | undefined;
    const cleanups: Array<() => void> = [];

    loading.then(supabase => {
      if (!active) return;

      const push = () => {
        if (!userId) return;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          supabase.from('learner_progress')
            .upsert({ user_id: userId, data: readProgress(), updated_at: new Date().toISOString() })
            .then(({ error }) => { if (error) console.error('Progress was not saved to your account.'); });
        }, 800);
      };

      const adopt = async (id: string) => {
        const { data, error } = await supabase.from('learner_progress').select('data').eq('user_id', id).maybeSingle();
        // If the account cannot be read, do not overwrite it with this browser's copy.
        if (error || !active) return;
        userId = id;
        writeProgress(local => {
          // A record left by a different account on a shared device is not merged in.
          const mine = local.owner && local.owner !== id ? emptyProgress : local;
          return { ...mergeProgress(mine, normalise(data?.data)), owner: id };
        });
      };

      const { data: auth } = supabase.auth.onAuthStateChange((event, session) => {
        const id = session?.user.id ?? null;
        if (id && id !== userId) {
          // Supabase warns against calling it from inside this callback.
          window.setTimeout(() => void adopt(id), 0);
        } else if (event === 'SIGNED_OUT') {
          userId = null;
          writeProgress(() => emptyProgress);
        }
      });
      cleanups.push(() => auth.subscription.unsubscribe(), subscribeProgress(push));
    });

    return () => {
      active = false;
      window.clearTimeout(timer);
      cleanups.forEach(cleanup => cleanup());
    };
  }, []);

  return null;
}
