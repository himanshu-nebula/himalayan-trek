interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="rounded-lg border bg-card">
      <div className="p-6">
        <h3 className="text-lg font-semibold">Recent Activity</h3>
      </div>
      <div className="border-t">
        <div className="divide-y">
          {activities.map((activity) => (
            <div key={activity.id} className="px-6 py-4">
              <div className="flex items-start space-x-3">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-xs font-medium">
                    {activity.user.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>{" "}
                    {activity.action}{" "}
                    <span className="font-medium">{activity.target}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}