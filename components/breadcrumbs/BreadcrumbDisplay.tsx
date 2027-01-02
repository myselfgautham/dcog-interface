'use client';

import { useBreadcrumbs } from '@/components/breadcrumbs/BreadcrumbProvider';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import React from 'react';

export function BreadcrumbDisplay() {
  // fetch the specified breadcrumbs
  const { breadcrumbs } = useBreadcrumbs();

  // don't render anything if there are no breadcrumbs
  if (!breadcrumbs.length) return null;

  return (
    <Breadcrumb>
      {/* Consists of breadcrumbs separated by chevrons  */}
      <BreadcrumbList>
        {/* Render all breadcrumbs except the last one */}
        {breadcrumbs.slice(0, -1).map((item, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem>
              <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
            </BreadcrumbItem>
            {/* Chevron separator between the breadcrumbs */}
            <BreadcrumbSeparator />
          </React.Fragment>
        ))}
        {/* Render the last breadcrumb in a different way */}
        <BreadcrumbItem>
          {/* Highlights the last item showing current position  */}
          <BreadcrumbPage>{breadcrumbs.at(-1)?.label}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
