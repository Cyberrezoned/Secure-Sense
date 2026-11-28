import { AccountPanel } from '@/components/learn/account-panel';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = {
  ...pageMetadata('Your Learning Account', 'Sign in to keep your SuleZeen course progress across devices.', '/learn/account'),
  robots: { index: false, follow: true },
};

export default function AccountPage() {
  return (
    <div className="shell max-w-xl py-14 md:py-20">
      <h1 className="display-1">Your account.</h1>
      <p className="lede mt-5">Keep your course progress across devices and send projects for review.</p>
      <AccountPanel />
    </div>
  );
}
