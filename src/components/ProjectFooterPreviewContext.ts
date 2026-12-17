import { createContext, type ReactNode } from 'react';

export type ProjectFooterPreviewProps = { href: string; title: string };
export const ProjectFooterPreviewContext = createContext<((props: ProjectFooterPreviewProps) => ReactNode) | null>(null);
