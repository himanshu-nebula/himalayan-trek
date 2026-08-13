'use client';

import { UpdateProfile } from '@/features/users/components/update-profile';
import { useUser } from '@/lib/auth';

type EntryProps = {
  label: string;
  value: string;
};
const Entry = ({ label, value }: EntryProps) => (
  <div className="py-3">
    <dt className="mb-1 text-sm font-medium text-muted-foreground">{label}</dt>
    <dd className="text-sm font-medium">
      {value || <span className="italic text-muted-foreground">Not set</span>}
    </dd>
  </div>
);

export const Profile = () => {
  const user = useUser();

  if (!user) return null;

  return (
    <div className="rounded-lg border bg-card shadow-sm">
      <div className="border-b p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your personal information
            </p>
          </div>
          <UpdateProfile />
        </div>
      </div>
      <div className="p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Entry label="First Name" value={user.data?.firstName ?? ''} />
          <Entry label="Last Name" value={user.data?.lastName ?? ''} />
          <Entry label="Email Address" value={user.data?.email ?? ''} />
          <Entry label="Role" value={user.data?.role ?? ''} />
        </div>
        <div className="mt-4 border-t pt-4">
          <Entry label="Bio" value={user.data?.bio ?? ''} />
        </div>
      </div>
    </div>
  );
};
