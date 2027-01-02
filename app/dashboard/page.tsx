import { SetBreadcrumbs } from '@/components/breadcrumbs/BreadcrumbProvider';

//TODO: Add a mechanism for displaying custom breadcrumbs
const breadcrumbs = [
  { label: 'Build your application', href: '#' },
  { label: 'Data Fetching', href: '#' },
];

export default function DashboardPage() {
  return (
    <>
      {/* Custom breadcrumbs to be displayed on the page */}
      <SetBreadcrumbs items={breadcrumbs} />

      {/* Primary content box with a flex layout */}
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        {/* TODO: Placeholder content; Replace with actual content */}
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          <div className="bg-muted/50 aspect-video rounded-xl" />
          <div className="bg-muted/50 aspect-video rounded-xl" />
          <div className="bg-muted/50 aspect-video rounded-xl" />
        </div>
        <div className="bg-muted/50 min-h-screen flex-1 rounded-xl md:min-h-min" />
      </div>
    </>
  );
}
