'use client';

import { useEffect } from 'react';
import { emptyProgress, mergeProgress, normalise, readProgress, subscribeProgress, writeProgress } from '@/lib/learn/progress';
import { getLearnerApi } from '@/lib/learn/cloudflare';

/** While someone is signed in, keep their account and this browser in step. */
export function ProgressSync() {
  useEffect(() => {
    const loading = getLearnerApi();
    if (!loading) return;
    let active = true;
    let userId: string | null = null;
    let adoptionId = 0;
    let timer: number | undefined;
    let retryTimer: number | undefined;
    let retryDelay = 1000;
    const cleanups: Array<() => void> = [];

    loading.then(supabase => {
      if (!active) return;

      let pending = false;
      const pauseSync = () => {
        window.clearTimeout(timer);
        window.clearTimeout(retryTimer);
        timer = undefined;
        retryTimer = undefined;
        pending = false;
      };

      const save = async () => {
        window.clearTimeout(timer);
        if (!userId || !pending || !active) return;
        pending = false;
        try {
          const { error } = await supabase.from('learner_progress')
            .upsert({ user_id: userId, data: readProgress(), updated_at: new Date().toISOString() });
          if (error) {
            pending = true;
            console.error('Progress was not saved to your account.', error);
            if (error.status !== 401 && error.status !== 400 && error.status !== 409 && active && retryTimer === undefined) {
              retryTimer = window.setTimeout(() => {
                retryTimer = undefined;
                void save();
              }, retryDelay);
              retryDelay = Math.min(retryDelay * 2, 30_000);
            }
            return;
          }
          retryDelay = 1000;
        } catch (error) {
          pending = true;
          console.error('Progress sync failed; it remains saved in this browser.', error);
          if (active && retryTimer === undefined) {
            retryTimer = window.setTimeout(() => {
              retryTimer = undefined;
              void save();
            }, retryDelay);
            retryDelay = Math.min(retryDelay * 2, 30_000);
          }
        }
      };
      const push = () => {
        if (!userId) return;
        pending = true;
        window.clearTimeout(timer);
        timer = window.setTimeout(save, 800);
      };
      // Save straight away when the learner switches tab or closes the page,
      // so the account and its results never miss the last lesson.
      const onHide = () => { if (document.visibilityState === 'hidden') save(); };
      document.addEventListener('visibilitychange', onHide);
      window.addEventListener('pagehide', save);
      cleanups.push(() => { document.removeEventListener('visibilitychange', onHide); window.removeEventListener('pagehide', save); });

      const adopt = async (id: string) => {
        const currentAdoptionId = ++adoptionId;
        userId = null;
        pauseSync();
        try {
          const { data, error } = await supabase.from('learner_progress').select('data').eq('user_id', id).maybeSingle();
          // If the account cannot be read, do not overwrite it with this browser's copy.
          if (error) throw new Error(error.message ?? 'Could not load account progress.');
          if (!active || currentAdoptionId !== adoptionId) return;
          userId = id;
          writeProgress(local => {
            // A record left by a different account on a shared device is not merged in.
            const mine = local.owner && local.owner !== id ? emptyProgress : local;
            const progressData = data && typeof data === 'object' && 'data' in data ? data.data : null;
            return { ...mergeProgress(mine, normalise(progressData)), owner: id };
          });
        } catch (error) {
          if (active && currentAdoptionId === adoptionId) {
            console.error('Could not load progress from your account.', error);
          }
        }
      };

      const { data: auth } = supabase.auth.onAuthStateChange((event, session) => {
        const id = session?.user.id ?? null;
        if (id && id !== userId) {
          // Supabase warns against calling it from inside this callback.
          window.setTimeout(() => void adopt(id), 0);
        } else if (!id) {
          adoptionId += 1;
          userId = null;
          pauseSync();
          if (event === 'SIGNED_OUT') writeProgress(() => emptyProgress);
        }
      });
      cleanups.push(() => auth.subscription.unsubscribe(), subscribeProgress(push));
    });

    return () => {
      active = false;
      window.clearTimeout(timer);
      window.clearTimeout(retryTimer);
      cleanups.forEach(cleanup => cleanup());
    };
  }, []);

  return null;
}
