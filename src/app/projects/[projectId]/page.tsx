"use client";

import { notFound, useParams } from 'next/navigation';
import ProjectTemplate from './project-template';

export default function ProjectDetailsPage() {
    const params = useParams();
    const projectId = params.projectId as string;

    // You can validate projectId here if needed
    const validProjectIds = ['localeyes', 'mamaparcel', 'media-marvels'];

    if (!validProjectIds.includes(projectId)) {
        notFound();
    }

    return <ProjectTemplate projectId={projectId} />;
}