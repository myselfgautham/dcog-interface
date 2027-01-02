'use client';

import React from 'react';

// type followed by each individual breadcrumb
export type Breadcrumb = {
  label: string; // label text shown to the user
  href: string; // link to redirect the user to; on click
};

// create a new context as per React convention
const BreadcrumbContext = React.createContext<{
  breadcrumbs: Breadcrumb[]; // list of existing crumbs
  setBreadcrumbs: (breadcrumbs: Breadcrumb[]) => void; // the setter function
}>({
  breadcrumbs: [], // initially there are no breadcrumbs
  setBreadcrumbs: () => {}, // do nothing (for now!)
});

// expose a provider to be used by sub-pages
export function BreadcrumbProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // hoist the states with a React helper hook
  const [breadcrumbs, setBreadcrumbs] = React.useState<Breadcrumb[]>([]);

  return (
    <BreadcrumbContext.Provider value={{ breadcrumbs, setBreadcrumbs }}>
      {/* Allows the children to use the breadcrumbs */}
      {children}
    </BreadcrumbContext.Provider>
  );
}

// this could be a helpful macro
export const useBreadcrumbs = () => React.useContext(BreadcrumbContext);

// helper component to easily set breadcrumbs from any server component page.tsx
export function SetBreadcrumbs({ items }: { items: Breadcrumb[] }) {
  const { setBreadcrumbs } = useBreadcrumbs();

  // use a React hook to set the breadcrumbs
  React.useEffect(() => {
    setBreadcrumbs(items);
  }, [items, setBreadcrumbs]); // when all dependencies are satisfied

  return null;
}
